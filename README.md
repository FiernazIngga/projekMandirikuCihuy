# My New VPS landing page

Static HTML landing page for Ubuntu 24.04 LTS + Nginx.

## Deploy on the VPS

1. Connect from your computer:
   `ssh USER@YOUR_VPS_PUBLIC_IP`

2. Update packages and install Nginx:
   `sudo apt update && sudo apt upgrade -y`
   `sudo apt install nginx -y`

3. On your local computer, upload `index.html`:
   `scp index.html USER@YOUR_VPS_PUBLIC_IP:/tmp/index.html`

4. On the VPS, publish it:
   `sudo install -m 644 /tmp/index.html /var/www/html/index.html`

5. Check Nginx:
   `sudo nginx -t`
   `sudo systemctl enable --now nginx`

6. Open `http://YOUR_VPS_PUBLIC_IP` in your browser.

If UFW is enabled, allow web traffic:
   `sudo ufw allow 'Nginx HTTP'`

Also ensure inbound TCP port 80 is allowed in your cloud provider's firewall/security group.
