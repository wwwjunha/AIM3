const { spawn } = require("node:child_process");
const net = require("node:net");
const os = require("node:os");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
const requestedPort = Number(process.env.PORT || "3000");

function getLocalIpv4Address() {
  const networks = os.networkInterfaces();

  for (const entries of Object.values(networks)) {
    for (const entry of entries || []) {
      if (!entry || entry.internal) {
        continue;
      }

      if (entry.family === "IPv4" || entry.family === 4) {
        return entry.address;
      }
    }
  }

  return null;
}

const localIpv4Address = getLocalIpv4Address();

function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();

    server.once("error", () => {
      resolve(false);
    });

    server.once("listening", () => {
      server.close(() => resolve(true));
    });

    server.listen(port, "0.0.0.0");
  });
}

async function findAvailablePort(startPort) {
  let port = startPort;

  while (!(await isPortAvailable(port))) {
    port += 1;
  }

  return port;
}

async function start() {
  const port = await findAvailablePort(requestedPort);

  if (port !== requestedPort) {
    console.log(`- Port ${requestedPort} is already in use. Starting on ${port} instead.`);
  }

  if (localIpv4Address) {
    console.log(`- Device:   http://${localIpv4Address}:${port}`);
  } else {
    console.log("- Device:   IPv4 address not found.");
  }

  const child = spawn(
    process.execPath,
    [nextBin, "dev", "--hostname", "0.0.0.0", "--port", String(port)],
    {
      cwd: projectRoot,
      stdio: "inherit",
      env: {
        ...process.env,
        PORT: String(port),
      },
    }
  );

  child.on("exit", (code) => {
    process.exit(code ?? 0);
  });
}

start().catch((error) => {
  console.error("Failed to start dev server.");
  console.error(error);
  process.exit(1);
});
