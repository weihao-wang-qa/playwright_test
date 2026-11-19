pipeline {
  agent any

  environment {
    IMAGE_NAME = "playwright-ts-demo:${BUILD_NUMBER}"
  }

  stages {
    stage('Build test image') {
      steps {
        sh 'docker build --tag "$IMAGE_NAME" .'
      }
    }

    stage('Run Playwright tests') {
      steps {
        withCredentials([
          usernamePassword(
            credentialsId: 'upex-ui-login',
            usernameVariable: 'TEST_EMAIL',
            passwordVariable: 'TEST_PASSWORD'
          ),
          usernamePassword(
            credentialsId: 'conduit-admin',
            usernameVariable: 'ADMIN_EMAIL',
            passwordVariable: 'ADMIN_PASSWORD'
          ),
          usernamePassword(
            credentialsId: 'conduit-user2',
            usernameVariable: 'USER2_EMAIL',
            passwordVariable: 'USER2_PASSWORD'
          )
        ]) {
          sh '''
            mkdir -p .ci-secrets playwright-report test-results allure-results

            node -e '
              const fs = require("fs");
              const users = {
                admin: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD },
                user2: { email: process.env.USER2_EMAIL, password: process.env.USER2_PASSWORD }
              };
              fs.writeFileSync(".ci-secrets/apiUser.json", JSON.stringify(users));
            '

            docker run --rm --ipc=host \
              -e TEST_EMAIL \
              -e TEST_PASSWORD \
              -v "$WORKSPACE/.ci-secrets:/run/secrets:ro" \
              -v "$WORKSPACE/playwright-report:/app/playwright-report" \
              -v "$WORKSPACE/test-results:/app/test-results" \
              -v "$WORKSPACE/allure-results:/app/allure-results" \
              "$IMAGE_NAME" \
              sh -c 'mkdir -p /app/.auth && cp /run/secrets/apiUser.json /app/.auth/apiUser.json && npx playwright test'
          '''
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**,test-results/**,allure-results/**', allowEmptyArchive: true
      sh 'rm -rf .ci-secrets'
    }
    success {
      echo 'Playwright tests passed.'
    }
  }
}
