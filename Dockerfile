ARG IMAGE
FROM ${IMAGE}
# The base image ships no system CA store.
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates \
 && rm -rf /var/lib/apt/lists/* \
 && ! grep -q MIICTjCCAdOgAwIBAgIKPPYHqWhwDtqLhDAKBggqhkjOPQQDAzBr /etc/ssl/certs/ca-certificates.crt
# Node otherwise trusts its compiled-in roots instead of the system store.
ENV NODE_OPTIONS=--use-openssl-ca
# Node.js before 26.15.1 is open to CVE-2026-143945.
RUN node -e 'const [a,b,c]=process.versions.node.split(".").map(Number);if(a<26||(a===26&&(b<15||(b===15&&c<1)))){console.error("Node "+process.version+" < 26.15.1");process.exit(1)}'
