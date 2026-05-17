import xmlrpc from "xmlrpc";

const url = "https://www.ptrfserp.com";
const db = "ASPK60";
const username = "fatink1@gmail.com";
const password = "aspk60";

const common = xmlrpc.createSecureClient({ url: `${url}/xmlrpc/2/common` });
common.methodCall('authenticate', [db, username, password, {}], (err, uid) => {
  if (err) {
    console.error("Auth Error:", err);
    return;
  }
  
  console.log("Authenticated UID:", uid);
  const models = xmlrpc.createSecureClient({ url: `${url}/xmlrpc/2/object` });
  
  // Fetch Stages
  models.methodCall('execute_kw', [db, uid, password, 'crm.stage', 'search_read', [[]], { fields: ['id', 'name'] }], (err, stages) => {
    if (err) console.error("Stages Error:", err);
    else console.log("STAGES:", stages);

    // Fetch Leads
    models.methodCall('execute_kw', [db, uid, password, 'crm.lead', 'search_read', [[]], { fields: ['id', 'name', 'stage_id', 'type'] }], (err, leads) => {
      if (err) console.error("Leads Error:", err);
      else console.log("LEADS:", leads.length, leads.slice(0, 3));
    });
  });
});
