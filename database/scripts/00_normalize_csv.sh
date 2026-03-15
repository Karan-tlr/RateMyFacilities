#!/bin/sh
set -eu

tr -d '\r' < /docker-entrypoint-initdb.d/34100180.csv > /tmp/34100180.csv
