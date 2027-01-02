FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
# A mistake in nginx.conf stops the build here, and the running site stays up
RUN nginx -t
COPY index.html /usr/share/nginx/html/index.html
COPY app-ads.txt robots.txt sitemap.xml /usr/share/nginx/html/
COPY liedetector /usr/share/nginx/html/liedetector
COPY sirralkalam /usr/share/nginx/html/sirralkalam
COPY pins /usr/share/nginx/html/pins
COPY blackscreen /usr/share/nginx/html/blackscreen
COPY accessview /usr/share/nginx/html/accessview
EXPOSE 80
