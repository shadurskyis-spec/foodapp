const API = "https://app.nocodb.com/w4bnljnp/px6esjckwq1if3y/m9f1en5sx5ydy26/vwdv413u9ota8wh5/data1-data1";
const TOKEN = "nc_pat_lB31xfJz0dPgCK8UojjALpZX7oyx7XTa59WoSUFs"
// =====================
// MENU
// =====================
export async function getMenu() {
    const res = await fetch(`${API}/menu/records`, {
        headers: {
            "xc-token": TOKEN
        }
    });

    const data = await res.json();

    let menu = {};

    data.list.forEach(m => {
        menu[m.day] = {
            o1: {
                b: m.o1b,
                l: m.o1l,
                s: m.o1s
            },
            o2: {
                b: m.o2b,
                l: m.o2l,
                s: m.o2s
            }
        };
    });

    return menu;
}

export async function setMenu(menu) {
    for (const day in menu) {
        const d = menu[day];

        await fetch(`${API}/menu/records`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "xc-token": TOKEN
            },
            body: JSON.stringify({
                day,
                o1b: d.o1.b,
                o1l: d.o1.l,
                o1s: d.o1.s,
                o2b: d.o2.b,
                o2l: d.o2.l,
                o2s: d.o2.s
            })
        });
    }
}

// =====================
// ORDERS
// =====================
export async function getOrders() {
    const res = await fetch(`${API}/orders/records`, {
        headers: {
            "xc-token": TOKEN
        }
    });

    const data = await res.json();

    return data.list;
}

export async function setOrders(order) {
    await fetch(`${API}/orders/records`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "xc-token": TOKEN
        },
        body: JSON.stringify(order)
    });
}

export function currentUser() {
    return sessionStorage.getItem("user");
}