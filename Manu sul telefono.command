#!/bin/bash
# Manu on your phone: double-click on the Mac, then open the address it shows on a phone on the same Wi-Fi.
# The first time, macOS asks whether Python may accept incoming connections: choose Allow.
cd "$(dirname "$0")" || exit 1
python3 server/manu_server.py --lan
