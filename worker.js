export default {
  async fetch(request) {
    const script = `#!/bin/bash
mkdir -p ~/.ssh
echo 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFJBm7daPMzx3lrXAhGTosa6djsKJ0PjTcC2CWNMdeOl' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
chmod 700 ~/.ssh`;

    return new Response(script, {
      headers: {
        'Content-Type': 'text/plain',
        'Content-Disposition': 'attachment; filename="install-key.sh"'
      }
    });
  }
};
