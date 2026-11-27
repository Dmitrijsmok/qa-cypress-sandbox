pipeline {
  agent any
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test')    { steps { sh 'xvfb-run -a npx cypress run' } }
  }
  post {
    always  { echo 'post always' }
    success { echo 'post success' }
    failure { echo 'post failure' }
  }
}
