const crypto = require("node:crypto");
const path = require("node:path");
const jsonServer = require("json-server");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = jsonServer.create();
const databaseFile = process.env.DB_FILE || path.join(__dirname, "db.json");
const router = jsonServer.router(databaseFile);
const db = router.db;
const port = Number(process.env.PORT) || 5005;
const jwtSecret = process.env.JWT_SECRET
    || (process.env.NODE_ENV === "production" ? null : crypto.randomBytes(32).toString("hex"));
const passwordHashPattern = /^\$2[aby]\$\d{2}\$/;
const passwordRequirements = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,100}$/;

if (!jwtSecret) {
    throw new Error("JWT_SECRET must be set in production");
}

app.use(jsonServer.defaults({ static: path.join(__dirname, "public") }));
app.use(jsonServer.bodyParser);

function getUsers() {
    const users = db.get("register").value();
    return Array.isArray(users) ? users : [];
}

function getPublicUser(user) {
    return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        email: user.email,
    };
}

function recordLogin(user) {
    if (!Array.isArray(db.get("login").value())) {
        db.set("login", []).write();
    }

    const loginEntry = {
        id: crypto.randomUUID(),
        userId: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        loggedInAt: new Date().toISOString(),
    };

    db.get("login").push(loginEntry).write();
}

function findUserByEmail(email) {
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    return getUsers().find((user) => String(user.email ?? "").trim().toLowerCase() === normalizedEmail);
}

async function verifyPassword(user, password) {
    if (passwordHashPattern.test(user.password)) {
        return bcrypt.compare(password, user.password);
    }

    if (user.password !== password) {
        return false;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    db.get("register").find({ id: user.id }).assign({ password: hashedPassword }).write();
    user.password = hashedPassword;
    return true;
}

app.post("/register", async (req, res) => {
    const firstName = String(req.body?.firstName ?? "").trim();
    const lastName = String(req.body?.lastName ?? "").trim();
    const phone = String(req.body?.phone ?? "").trim();
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");

    if (!firstName || !lastName || !email || !phone || !password) {
        return res.status(400).json({ message: "All registration fields are required" });
    }

    if (!passwordRequirements.test(password)) {
        return res.status(400).json({ message: "Password does not meet the required format" });
    }

    if (findUserByEmail(email)) {
        return res.status(409).json({ message: "An account with this email already exists" });
    }

    try {
        const user = {
            id: crypto.randomUUID(),
            firstName,
            lastName,
            phone,
            email,
            password: await bcrypt.hash(password, 12),
        };

        db.get("register").push(user).write();
        return res.status(201).json(getPublicUser(user));
    } catch (error) {
        console.error("Registration failed:", error);
        return res.status(500).json({ message: "Registration failed" });
    }
});

app.post("/login", async (req, res) => {
    try {
        const email = String(req.body?.email ?? "").trim().toLowerCase();
        const password = String(req.body?.password ?? "");

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = findUserByEmail(email);
        if (!user || !(await verifyPassword(user, password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const accessToken = jwt.sign(
            { sub: String(user.id) },
            jwtSecret,
            { expiresIn: "1h" },
        );

        recordLogin(user);

        return res.json({
            accessToken,
            register: getPublicUser(user),
        });
    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({ message: "Login failed" });
    }
});

app.all("/login", (_req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.all("/login/*", (_req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.all("/register", (_req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.all("/register/*", (_req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use(router);

app.use((error, _req, res, _next) => {
    console.error("Backend request failed:", error);
    res.status(500).json({ message: "Internal server error" });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`DivinTouch API listening on port ${port}`);
    });
}

module.exports = app;
