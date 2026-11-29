pipeline {
  agent any
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test')    { steps { sh 'xvfb-run -a bash run-tests.sh' } }
  }
  post {
    always  { echo 'post always'
      junit allowEmptyResults: true, testResults: 'results/*.xml' }
    success { echo 'post success' }
    failure { echo 'post failure' }
  }
}
