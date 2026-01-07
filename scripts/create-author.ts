import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"
import readline from "readline"

const prisma = new PrismaClient()

const MIN_PASSWORD_LENGTH = 8

const ask = (question: string): Promise<string> => {
	const rl = readline.createInterface({
		input: process.stdin,
		output: process.stdout,
	})

	return new Promise(resolve => {
		rl.question(question, answer => {
			rl.close()
			process.stdout.write("\n")
			resolve(answer.trim())
		})
	})
}

const fail = (message: string): never => {
	throw new Error(message)
}

const main = async () => {
	console.log("======================================================================")
	console.log(" Create a new AUTHOR account")
	console.log("======================================================================\n")

	const email = await ask("Email: ")
	if (!email) fail("Email is required.")

	const firstName = await ask("First name: ")
	if (!firstName) fail("First name is required.")

	const lastName = await ask("Last name: ")
	if (!lastName) fail("Last name is required.")

	const password = await ask("Password: ")
	if (!password) fail("Password is required.")

	if (password.length < MIN_PASSWORD_LENGTH) {
		fail(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`)
	}

	const confirmPassword = await ask("Confirm password: ")
	if (password !== confirmPassword) {
		fail("Passwords do not match.")
	}

	const existingAuthor = await prisma.author.findUnique({
		where: { email },
	})

	if (existingAuthor) {
		fail(`Author with email "${email}" already exists.`)
	}

	const passwordHash = await bcrypt.hash(password, 12)

	const author = await prisma.author.create({
		data: {
			email,
			passwordHash,
			firstName,
			lastName,
		},
	})

	console.log("\n✅ Author created successfully:")
	console.log({
		id: author.id,
		email: author.email,
		name: `${author.firstName} ${author.lastName}`,
	})
}

main()
	.catch(err => {
		console.error("\n❌ Error:", err.message)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})

// npx ts-node scripts/create-author.ts
