# Portfolio

## Edit and build (on your computer, needs Node 22.12+)
Change your details in `src/content.js`, then:

    npm install
    npm run dev      # preview while editing
    npm test
    npm run build    # output in dist/

## Host on Proxmox
1. Create a Debian LXC container. Add your SSH public key in the creation wizard.
2. In the container:

       apt update && apt install -y nginx
       mkdir -p /var/www/portfolio

3. From this folder on your computer:

       scp -r dist/. root@CONTAINER_IP:/var/www/portfolio/
       scp nginx.conf root@CONTAINER_IP:/etc/nginx/sites-available/portfolio

4. In the container (the second line turns off nginx's default site):

       ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
       rm /etc/nginx/sites-enabled/default
       nginx -t && systemctl reload nginx

To update later, rebuild and repeat the first `scp`.

## Domain and HTTPS
In Nginx Proxy Manager, add a proxy host for your domain that forwards to
`http://CONTAINER_IP:80`, then request a certificate on its SSL tab.

## Photos
- Hero: `public/hero.jpg`
- Project images load from Unsplash: Shubham Dhage (cubes), Solal Ohayon (martial arts)
