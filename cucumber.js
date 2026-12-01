// Cucumber settings (replaces TestRunner.java)
module.exports = {
    default: {
        paths: ['features/**/*.feature'],      // where the Gherkin files are
        requireModule: ['ts-node/register'],   // lets Cucumber read .ts files directly
        require: ['src/**/*.ts'],              // where World, hooks and steps are (the "glue")
        format: [
            'progress-bar',
            'html:reports/cucumber-report.html',
            'json:reports/cucumber-report.json',
        ],
    },
};