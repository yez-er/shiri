#!/bin/bash
cd "$(dirname "$0")" || exit 1
python3 server.py || read -p '需要 Python 3，或请检查端口 19836 是否已被占用。按回车退出。'
