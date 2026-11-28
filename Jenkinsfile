pipeline {
  agent any
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test')    { steps { sh 'xvfb-run -a bash run-tests.sh' } }
  }
  post {
    always  { echo 'post always' }
    success { echo 'post success' }
    failure { echo 'post failure' }
  }
}
