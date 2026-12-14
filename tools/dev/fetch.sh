#!/bin/sh
# Download the pinned tool releases for this architecture and verify each SHA-256.
set -eu
case $(dpkg --print-architecture) in
    arm64)
        trivy=ARM64
        trivy_sum=fd74c0251b136a68532f1cdbe38c3a52c2da1b4f11b0b81f643babfbc36ca595
        hadolint=arm64
        hadolint_sum=1456de767eff1cdd566a4a2f73d600f98d9f7af7e010212de98b40a02e02802e
        actionlint=arm64
        actionlint_sum=325e971b6ba9bfa504672e29be93c24981eeb1c07576d730e9f7c8805afff0c6
        zizmor=aarch64-unknown-linux-gnu
        zizmor_sum=aa487c792a7cbbe86e4f8dccd3b66de33b3b51813c090aaa0842d7ea08a3fc35 ;;
    amd64)
        trivy=64bit
        trivy_sum=c9504e6ff8184b91e8e7266c84ad8538f76347f1e5488e07cb083855883cd9a6
        hadolint=x86_64
        hadolint_sum=a61d39d96e6567f80066a978f37374116392ebae7024f1e09130eb1c96402244
        actionlint=amd64
        actionlint_sum=8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8
        zizmor=x86_64-unknown-linux-gnu
        zizmor_sum=3e6a301c7a820a2501915f5a9de8c0486da82bdec7965f068477538a98743d43 ;;
    *) echo 'Unsupported architecture' >&2; exit 1 ;;
esac
get() {
    curl -fsSL --proto '=https' --tlsv1.2 -o "$1" "$2"
    printf '%s  %s\n' "$3" "$1" | sha256sum -c --quiet -
}
cd /tmp
get trivy.tgz "https://github.com/aquasecurity/trivy/releases/download/v0.77.0/trivy_0.77.0_Linux-$trivy.tar.gz" "$trivy_sum"
tar -xzf trivy.tgz -C /usr/local/bin trivy
get /usr/local/bin/hadolint "https://github.com/hadolint/hadolint/releases/download/v2.16.1/hadolint-linux-$hadolint" "$hadolint_sum"
chmod 0755 /usr/local/bin/hadolint
get actionlint.tgz "https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_$actionlint.tar.gz" "$actionlint_sum"
tar -xzf actionlint.tgz -C /usr/local/bin actionlint
get zizmor.tgz "https://github.com/zizmorcore/zizmor/releases/download/v1.33.1/zizmor-$zizmor.tar.gz" "$zizmor_sum"
tar -xzf zizmor.tgz -C /usr/local/bin zizmor
rm -f /tmp/*.tgz
