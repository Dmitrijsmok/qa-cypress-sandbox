FROM node:22-bookworm AS node
FROM jenkins/jenkins:lts-jdk17
USER root
COPY --from=node /usr/local /usr/local
RUN apt-get update && apt-get install -y xvfb libgtk-3-0 libnotify4 libnss3 libxss1 libasound2 libxtst6 libgbm1 && rm -rf /var/lib/apt/lists/*
USER jenkins
