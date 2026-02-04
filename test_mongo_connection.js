import mongoose from 'mongoose';
import 'dotenv/config';

async function testConnection() {
    console.log("--- Testing MongoDB Connection ---");

    // 1. Test from .env
    const envUri = process.env.MONGODB_URI;
    console.log(`\n1. Testing URI from .env:`);
    console.log(`   ${envUri.replace(/:([^:@]+)@/, ':****@')}`); // Hide password in log

    try {
        await mongoose.connect(envUri);
        console.log("   ✅ Success! Connected using .env credentials.");
        await mongoose.disconnect();
    } catch (err) {
        console.log("   ❌ Failed to connect using .env credentials.");
        console.error("      Error:", err.message);
    }

    // 2. Test with user 'phuc' (as requested)
    // Construct URI with 'phuc' user but same host/options
    // The original is: mongodb+srv://phuche2004p_db:02052004@phuc.si4wpcg.mongodb.net/?appName=phuc
    // We want: mongodb+srv://phuc:02052004@phuc.si4wpcg.mongodb.net/?appName=phuc

    if (envUri) {
        let customUri = envUri.replace('phuche2004p_db', 'phuc');
        // Just in case the password in .env is different, ensure we use the one provided by user '02052004'
        // But here the password in .env is ALREADY '02052004'.

        console.log(`\n2. Testing URI with user 'phuc':`);
        console.log(`   ${customUri.replace(/:([^:@]+)@/, ':****@')}`);

        try {
            await mongoose.connect(customUri);
            console.log("   ✅ Success! Connected using user 'phuc'.");
            await mongoose.disconnect();
        } catch (err) {
            console.log("   ❌ Failed to connect using user 'phuc'.");
            console.error("      Error:", err.message);
        }
    }

    console.log("\n--- Test Completed ---");
}

testConnection();
