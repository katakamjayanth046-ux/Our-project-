const DB_URL = "https://avanthi-evoting-default-rtdb.firebaseio.com";

async function syncToCloud(key, data) {
    try {
        await fetch(${DB_URL}/avanthi_election/${key}.json, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    } catch (e) { console.error("Cloud Sync Error:", e); }
}

async function pullFromCloud() {
    try {
        const res = await fetch(${DB_URL}/avanthi_election.json);
        const cloudData = await res.json();
        if (cloudData) {
            if (cloudData.avanthi_candidates) localStorage.setItem('avanthi_candidates', JSON.stringify(cloudData.avanthi_candidates));
            if (cloudData.avanthi_voters) localStorage.setItem('avanthi_voters', JSON.stringify(cloudData.avanthi_voters));
            if (cloudData.avanthi_voted_list) localStorage.setItem('avanthi_voted_list', JSON.stringify(cloudData.avanthi_voted_list));
            if (cloudData.avanthi_nota_votes !== undefined) localStorage.setItem('avanthi_nota_votes', cloudData.avanthi_nota_votes);
            if (cloudData.avanthi_end_time) localStorage.setItem('avanthi_end_time', cloudData.avanthi_end_time);
            if (cloudData.avanthi_election_status) localStorage.setItem('avanthi_election_status', cloudData.avanthi_election_status);
            if (cloudData.avanthi_nota_enabled !== undefined) localStorage.setItem('avanthi_nota_enabled', cloudData.avanthi_nota_enabled);
            if (cloudData.receipt_maps) {
                Object.keys(cloudData.receipt_maps).forEach(k => localStorage.setItem(k, cloudData.receipt_maps[k]));
            }
        }
    } catch (e) { console.error("Cloud Pull Error:", e); }
}
