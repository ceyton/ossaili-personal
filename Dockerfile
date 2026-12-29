FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY liedetector /usr/share/nginx/html/liedetector
EXPOSE 80
