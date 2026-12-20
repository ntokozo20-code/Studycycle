const supabase = require("./supabase");

async function testConnection() {
  const { error } = await supabase.auth.admin.listUsers({
    page: 1,
    perPage: 1
  });

  if (error) {
    console.log("Supabase connection failed:");
    console.log(error.message);
  } else {
    console.log("Supabase connection successful!");
  }
}

testConnection();