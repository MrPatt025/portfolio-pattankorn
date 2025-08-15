module.exports = {
    ci: {
        collect: {
            url: ["http://localhost:3000"],
            startServerCommand: "npm run start",
            numberOfRuns: 1
        },
        upload: {
            target: "temporary-public-storage"
        },
        assert: {
            assertions: {
                "categories:accessibility": ["error", { minScore: 1 }],
                "categories:best-practices": ["warn", { minScore: 0.9 }],
                "categories:performance": ["warn", { minScore: 0.8 }],
                "categories:seo": ["warn", { minScore: 0.9 }]
            }
        }
    }
};
