// the text phones read as "join this network"
const escape = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');

export const wifiText = (name: string, password: string) =>
  password ? `WIFI:T:WPA;S:${escape(name)};P:${escape(password)};;` : `WIFI:T:nopass;S:${escape(name)};;`;
