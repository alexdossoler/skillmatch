#!/bin/bash
# Uninstall script for SkillMatch systemd services

echo "========================================"
echo "SkillMatch Deployment Uninstall"
echo "========================================"

if [ "$EUID" -ne 0 ]; then
    echo "Please run as root (sudo ./uninstall-services.sh)"
    exit 1
fi

echo "Stopping services..."
systemctl stop ngrok-skillmatch.service 2>/dev/null
systemctl stop skillmatch.service 2>/dev/null

echo "Disabling services..."
systemctl disable ngrok-skillmatch.service 2>/dev/null
systemctl disable skillmatch.service 2>/dev/null

echo "Removing service files..."
rm -f /etc/systemd/system/skillmatch.service
rm -f /etc/systemd/system/ngrok-skillmatch.service

echo "Reloading systemd daemon..."
systemctl daemon-reload

echo ""
echo "Services removed. Log files preserved at:"
echo "  /var/log/skillmatch.log"
echo "  /var/log/ngrok-skillmatch.log"
echo ""
echo "To remove log files: sudo rm /var/log/skillmatch.log /var/log/ngrok-skillmatch.log"
