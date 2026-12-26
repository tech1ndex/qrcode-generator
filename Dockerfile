FROM quay.io/nginx/nginx-unprivileged:stable-alpine@sha256:b21a4fb0c5ab736b3f6f6f268d1b99880a1e5b3d45bab58791280ec317aaa25d
COPY ./index.html /usr/share/nginx/html/index.html
COPY ./lib/qrcode.min.js /usr/share/nginx/html/lib/qrcode.min.js
COPY ./lib/tailwind.min.css /usr/share/nginx/html/lib/tailwind.min.css

COPY js/ /usr/share/nginx/html/js/

# Register .mjs so browsers can load ES modules.
USER root
RUN sed -i '/application\/javascript/ s/ js;/ js mjs;/' /etc/nginx/mime.types \
    && grep -Eq 'application/javascript[[:space:]]+js mjs;' /etc/nginx/mime.types
USER 101:101

EXPOSE 8080
