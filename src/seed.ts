import { User } from "./app.ts";

const insertManyFun = async () => {
    await User.insertMany(
        [
            {
                "name": "Aarav Kumar",
                "email": "aarav.kumar@example.com"
            },
            {
                "name": "Riya Sharma",
                "email": "riya.sharma@example.com"
            },
            {
                "name": "Vansh Patel",
                "email": "vansh.patel@example.com"
            },
            {
                "name": "Ishita Mehta",
                "email": "ishita.mehta@example.com"
            },
            {
                "name": "Kunal Verma",
                "email": "kunal.verma@example.com"
            }
        ]

    )
}

insertManyFun()