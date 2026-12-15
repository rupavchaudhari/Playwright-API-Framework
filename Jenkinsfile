
pipeline {
    agent any

    environment {
        TEST_ENV = 'qa'
        BASE_URL = 'https://jsonplaceholder.typicode.com'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Start Mock Server and Run Tests') {
            steps {
                bat '''
                    start "MockServer" /B cmd /c "npx tsx utils/mockServer.ts"
                    powershell -NoProfile -Command "Start-Sleep -Seconds 5"
                    npx playwright test
                '''
            }
        }
    }

    post {
    always {
        archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
        archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true

        publishHTML(target: [
            reportName: 'Playwright API Test Report',
            reportDir: 'playwright-report',
            reportFiles: 'index.html',
            keepAll: true,
            alwaysLinkToLastBuild: true,
            allowMissing: true
        ])
    }
    }
}
