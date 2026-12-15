# Development and check environment for the site. Built from tools/dev as the context.
FROM node:26.14.0-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389
SHELL ["/bin/sh", "-eu", "-c"]
# Debian packages come from a dated snapshot, so rebuilds get the same versions.
RUN printf '%s\n' \
        'Types: deb' \
        'URIs: http://snapshot.debian.org/archive/debian/20261201T000000Z' \
        'Suites: trixie trixie-updates' \
        'Components: main' \
        'Signed-By: /usr/share/keyrings/debian-archive-keyring.pgp' \
        > /etc/apt/sources.list.d/debian.sources \
    && printf 'Acquire::Check-Valid-Until "false";\n' > /etc/apt/apt.conf.d/99snapshot
# hadolint ignore=DL3008
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl git jq shellcheck \
        fontconfig fonts-inter fonts-jetbrains-mono \
    && rm -rf /var/lib/apt/lists/*
COPY fetch.sh /usr/local/sbin/fetch.sh
RUN sh /usr/local/sbin/fetch.sh && rm /usr/local/sbin/fetch.sh
# Any user may write the caches: on Linux hosts scripts/dev runs as the calling user.
RUN git config --system --add safe.directory /workspace \
    && mkdir -p /home/dev/.npm /home/dev/.cache \
    && chmod 0777 /home/dev /home/dev/.npm /home/dev/.cache
ENV HOME=/home/dev \
    NPM_CONFIG_IGNORE_SCRIPTS=true \
    NPM_CONFIG_FUND=false \
    NPM_CONFIG_AUDIT=false \
    ASTRO_TELEMETRY_DISABLED=1 \
    WRANGLER_SEND_METRICS=false \
    TRIVY_CACHE_DIR=/home/dev/.cache/trivy \
    PATH=/workspace/node_modules/.bin:$PATH
USER 1000:1000
WORKDIR /workspace
