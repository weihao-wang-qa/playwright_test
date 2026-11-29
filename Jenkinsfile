pipeline {
    // The Jenkins node must provide Git and access to the Docker daemon.
    agent {
        label 'qa-agent'
    }

    options {
        skipDefaultCheckout(true)
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20', artifactNumToKeepStr: '10'))
    }

    // TEST_EMAIL is a build parameter. TEST_PASSWORD stays in Jenkins Credentials.
    parameters {
        string(
            name: 'TEST_EMAIL',
            defaultValue: 'testuser@upex.dev',
            description: 'UI test account email.'
        )
        string(
            name: 'ADMIN_EMAIL',
            defaultValue: 'koori@test.com',
            description: 'Default API administrator account email.'
        )
        string(
            name: 'USER2_EMAIL',
            defaultValue: 'koori1@text.com',
            description: 'API user2 account email.'
        )
    }

    environment {
        IMAGE_NAME = "playwright-ts-demo:${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                // Avoid stale reports, authentication files, or secrets from a prior build.
                deleteDir()
                checkout scm
            }
        }

        stage('Verify qa-agent runtime') {
            steps {
                sh '''
                    set -eu
                    echo '===== Execution Environment ====='
                    echo "Hostname: $(hostname)"
                    echo "User: $(whoami)"
                    echo "Working Directory: $(pwd)"
                    echo '===== Git Version ====='
                    git --version
                    echo '===== Docker Version ====='
                    docker --version
                    echo '===== Docker Access ====='
                    docker ps
                '''
            }
        }

        stage('Build Playwright test image') {
            steps {
                sh 'docker build --tag "$IMAGE_NAME" .'
            }
        }

        stage('Validate test configuration') {
            steps {
                sh '''
                    set -eu
                    [ -n "${TEST_EMAIL:-}" ] || {
                        echo 'ERROR: Missing Jenkins build parameter: TEST_EMAIL' >&2
                        exit 1
                    }
                '''
            }
        }

        stage('Run Playwright tests') {
            steps {
                withCredentials([
                    // Create this as a Jenkins "Secret text" credential.
                    string(credentialsId: 'TEST_PASSWORD', variable: 'TEST_PASSWORD'),
                    string(credentialsId: 'ADMIN_PASSWORD', variable: 'ADMIN_PASSWORD'),
                    string(credentialsId: 'USER2_PASSWORD', variable: 'USER2_PASSWORD')
                ]) {
                    sh '''
                        set -eu
                        [ -n "${TEST_PASSWORD:-}" ] && [ -n "${ADMIN_PASSWORD:-}" ] && [ -n "${USER2_PASSWORD:-}" ] || {
                            echo 'ERROR: Missing Jenkins password credential.' >&2
                            exit 1
                        }
                        [ -n "${ADMIN_EMAIL:-}" ] && [ -n "${USER2_EMAIL:-}" ] || {
                            echo 'ERROR: Missing Jenkins API email build parameter.' >&2
                            exit 1
                        }

                        # apiUser.json is needed only for the API fixtures. It is mounted
                        # read-only and copied into the disposable Playwright container.
                        mkdir -p .ci-secrets playwright-report test-results allure-results
                        node -e '
                            const fs = require("fs");
                            const users = {
                              admin: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD },
                              user2: { email: process.env.USER2_EMAIL, password: process.env.USER2_PASSWORD }
                            };
                            fs.writeFileSync(".ci-secrets/apiUser.json", JSON.stringify(users));
                        '

                        # --rm removes the one-off container after either a pass or failure.
                        docker run --rm --ipc=host \
                          --user "$(id -u):$(id -g)" \
                          -e HOME=/tmp \
                          -e TEST_EMAIL \
                          -e TEST_PASSWORD \
                          -v "$WORKSPACE/.ci-secrets:/run/secrets:ro" \
                          -v "$WORKSPACE/playwright-report:/app/playwright-report" \
                          -v "$WORKSPACE/test-results:/app/test-results" \
                          -v "$WORKSPACE/allure-results:/app/allure-results" \
                          "$IMAGE_NAME" \
                          sh -c 'set -eu; mkdir -p /app/.auth; cp /run/secrets/apiUser.json /app/.auth/apiUser.json; npx playwright test tests/testToolTips.spec.ts tests/testNewPage.spec.ts'
                    '''
                }
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'test-results/**/*.xml'
            // Requires the Jenkins Allure plugin and a configured Allure command-line tool.
            script {
                if (fileExists('allure-results')) {
                    allure includeProperties: false,
                           results: [[path: 'allure-results']]
                }
            }
            archiveArtifacts artifacts: 'playwright-report/**,test-results/**,allure-results/**', allowEmptyArchive: true
            // The secret is temporary; reports remain available as Jenkins artifacts.
            sh 'rm -rf .ci-secrets'
        }
        success {
            echo 'Playwright tests passed.'
        }
    }
}
