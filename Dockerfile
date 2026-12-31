FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY app-ads.txt robots.txt sitemap.xml /usr/share/nginx/html/
COPY liedetector /usr/share/nginx/html/liedetector
COPY sirralkalam /usr/share/nginx/html/sirralkalam
COPY pins /usr/share/nginx/html/pins
EXPOSE 80
