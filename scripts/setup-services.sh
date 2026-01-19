#!/bin/bash
# Setup script for SkillMatch systemd services on Nobara/Fedora

echo "========================================"
echo "SkillMatch Deployment Setup"
echo "========================================"

# Check if running as root
if [ "$EUID" -ne 0 ]; then
    echo "Please run as root (sudo ./setup-services.sh)"
    exit 1
fi

# Get the actual user (not root)
ACTUAL_USER=${SUDO_USER:-ramon}
echo "Installing services for user: $ACTUAL_USER"

# Create log files with proper permissions
echo "Creating log files..."
touch /var/log/skillmatch.log
touch /var/log/ngrok-skillmatch.log
chown $ACTUAL_USER:$ACTUAL_USER /var/log/skillmatch.log
chown $ACTUAL_USER:$ACTUAL_USER /var/log/ngrok-skillmatch.log

# Copy service files to systemd directory
echo "Installing systemd service files..."
cp /home/$ACTUAL_USER/vm/billiondollarapp/systemd/skillmatch.service /etc/systemd/system/
cp /home/$ACTUAL_USER/vm/billiondollarapp/systemd/ngrok-skillmatch.service /etc/systemd/system/

# Reload systemd daemon
echo "Reloading systemd daemon..."
systemctl daemon-reload

# Enable services to start on boot
echo "Enabling services..."
systemctl enable skillmatch.service
systemctl enable ngrok-skillmatch.service

# Start the services
echo "Starting services..."
systemctl start skillmatch.service
sleep 5  # Wait for app to start
systemctl start ngrok-skillmatch.service

# Check status
echo ""
echo "========================================"
echo "Service Status:"
echo "========================================"
systemctl status skillmatch.service --no-pager
echo ""
systemctl status ngrok-skillmatch.service --no-pager

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Useful commands:"
echo "  View SkillMatch logs:    sudo journalctl -u skillmatch.service -f"
echo "  View ngrok logs:         sudo journalctl -u ngrok-skillmatch.service -f"
echo "  Restart SkillMatch:      sudo systemctl restart skillmatch.service"
echo "  Restart ngrok:           sudo systemctl restart ngrok-skillmatch.service"
echo "  Stop all:                sudo systemctl stop skillmatch.service ngrok-skillmatch.service"
echo ""
echo "After ngrok starts, check your ngrok dashboard for the public URL:"
echo "  https://dashboard.ngrok.com/endpoints"
echo ""
