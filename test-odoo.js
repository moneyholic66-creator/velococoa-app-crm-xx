import xmlrpc from "xmlrpc";

const url = "https://www.ptrfserp.com";
const db = "ASPK60";
const username = "fatink1@gmail.com";
const password = "aspk60";

const common = xmlrpc.createSecureClient({ url: `${url}/xmlrpc/2/common` });
console.log("Attempting to connect to:", `${url}/xmlrpc/2/common`);
common.methodCall('authenticate', [db, username, password, {}], (err, value) => {
  if (err) {
    console.error("Error connecting to Odoo:", err.message);
    if (err.res && err.res.statusCode) {
       console.error("Status Code:", err.res.statusCode);
    }
  } else {
    console.log("Successfully authenticated! UID:", value);
  }
});
