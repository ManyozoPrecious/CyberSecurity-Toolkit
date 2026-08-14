import { useState } from "react";
import ToolLayout from "../components/ToolLayout";

// Represent an IPv4 address as a single 32-bit integer so the math
// (masking, network/broadcast, ranges) is just bitwise operations.
function ipToInt(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) {
    return null;
  }
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function intToIp(int) {
  return [(int >>> 24) & 255, (int >>> 16) & 255, (int >>> 8) & 255, int & 255].join(".");
}

function SubnetCalculator() {
  const [ip, setIp] = useState("192.168.1.10");
  const [prefix, setPrefix] = useState(24);

  const ipInt = ipToInt(ip);
  const validPrefix = prefix >= 0 && prefix <= 32;
  const valid = ipInt !== null && validPrefix;

  let result = null;
  if (valid) {
    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const network = (ipInt & maskInt) >>> 0;
    const broadcast = (network | (~maskInt >>> 0)) >>> 0;
    const totalHosts = Math.pow(2, 32 - prefix);
    const usableHosts = prefix >= 31 ? totalHosts : Math.max(totalHosts - 2, 0);

    result = {
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      mask: intToIp(maskInt),
      firstHost: prefix >= 31 ? intToIp(network) : intToIp(network + 1),
      lastHost: prefix >= 31 ? intToIp(broadcast) : intToIp(broadcast - 1),
      usableHosts,
    };
  }

  return (
    <ToolLayout
      tag="IP_SUBNET"
      title="IP / Subnet Calculator"
      description="Calculate network, broadcast, and usable host range for an IPv4 CIDR block."
    >
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
        <div className="flex flex-wrap gap-4">
          <div className="min-w-[10rem] flex-1">
            <label className="mb-2 block text-sm text-gray-400">IP address</label>
            <input
              value={ip}
              onChange={(e) => setIp(e.target.value)}
              placeholder="192.168.1.10"
              className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-cyan-400/50"
            />
          </div>
          <div className="w-28">
            <label className="mb-2 block text-sm text-gray-400">Prefix (/)</label>
            <input
              type="number"
              min={0}
              max={32}
              value={prefix}
              onChange={(e) => setPrefix(Number(e.target.value))}
              className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-cyan-400/50"
            />
          </div>
        </div>

        {!valid && ip.length > 0 && (
          <p className="mt-4 text-sm text-red-400">
            Enter a valid IPv4 address and a prefix between 0 and 32.
          </p>
        )}

        {valid && (
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
            {[
              ["Network", result.network],
              ["Broadcast", result.broadcast],
              ["Subnet mask", result.mask],
              ["First host", result.firstHost],
              ["Last host", result.lastHost],
              ["Usable hosts", result.usableHosts.toLocaleString()],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-black/40 p-3">
                <dt className="text-xs text-gray-500">{label}</dt>
                <dd className="mt-1 font-mono text-cyan-300">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </ToolLayout>
  );
}

export default SubnetCalculator;
