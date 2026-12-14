import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["chauncey-palaeobotanic-reatha.ngrok-free.dev"],
  async redirects() {
    return [
      {
        // Gestão de resíduos e Planos de resíduos viraram um serviço só (PGRS).
        source: "/servicos/gestao-de-residuos-manaus",
        destination: "/servicos/pgrs-pgrss-manaus",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [{ source: "/llm.txt", destination: "/llms.txt" }];
  },
};

export default nextConfig;
