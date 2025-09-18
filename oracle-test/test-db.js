// File: test-db.js
const oracledb = require('oracledb');

// On macOS, you might need to specify the location of Thick driver binaries
// if the Thin driver (default) fails. For now, we'll try the easy way first.
// oracledb.initOracleClient({ libDir: '/Users/your_user/oracle/instantclient_19_8' });

// --- Configuration ---
// Details from your friend's ngrok tunnel and database setup
const dbConfig = {
    user: "C##LOAN_APP",
    password: "password", // The password for the C##LOAN_APP user
    // The connect string is built from the ngrok URL: host:port/ServiceName
    // Host: 0.tcp.in.ngrok.io
    // Port: 18683
    // Service Name: XE (default for Oracle Express Edition)
    connectString: "0.tcp.in.ngrok.io:18683/XE"
};

async function testConnection() {
    let connection;
    console.log("Attempting to connect to the Oracle database via ngrok...");
    console.log(`Target: ${dbConfig.connectString}`);

    try {
        // Get a connection from the connection pool
        connection = await oracledb.getConnection(dbConfig);
        console.log("\n✅ Success! Connection established.");

        // --- Execute a simple query to confirm ---
        console.log("Executing a test query (SELECT 1 FROM DUAL)...");
        const result = await connection.execute(`SELECT 'Connection successful!' AS message FROM DUAL`);
        
        if (result.rows && result.rows.length > 0) {
            console.log("Query Result:", result.rows[0][0]);
        } else {
            console.log("Query executed but returned no rows.");
        }

    } catch (err) {
        console.error("\n❌ Error! Failed to connect or execute query.");
        console.error("This could be due to a few reasons:");
        console.error("  1. Your friend's ngrok tunnel is not running.");
        console.error("  2. The ngrok URL (host/port) has changed.");
        console.error("  3. A firewall on your friend's computer is blocking the connection.");
        console.error("  4. The database credentials (user/password) are incorrect.");
        console.error("\nFull error message below:\n", err);

    } finally {
        if (connection) {
            try {
                // Close the connection
                await connection.close();
                console.log("\nConnection closed successfully.");
            } catch (err) {
                console.error("Error while closing the connection: ", err);
            }
        }
    }
}

// Run the test
testConnection();