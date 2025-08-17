async function getContacts(req, res) {
  try {
    const [results] = await req.db.query("SELECT * FROM contacts");
    res.status(200).json(results);
  } catch (error) {
    res.status(500).send(error);
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).send("Missing email or password");
    }

    const [rows] = await req.db.query(
      `SELECT * FROM contacts WHERE email = "${email}"`
    );

    const user = rows[0];

    if (user.password === password) {
      res.status(200).send("login Successful");
    } else {
      res.status(400).send("Invalid email or password");
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
}

async function signUp(req, res) {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!email || !password || !firstName || !lastName) {
      res.status.send("Incomplete data");
    }

    const [rows] = await req.db.query(`
        INSERT INTO contacts (firstName, lastName, email, password)
        VALUES ("${firstName}", "${lastName}", "${email}", "${password}")
        `);

    res.status(200);

    res.send("Account creation successful");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
}

export { getContacts, login, signUp };
