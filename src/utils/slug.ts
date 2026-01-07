import slugify from "slugify"
import prisma from "@config/prisma"

export const generateUniqueSlug = async (title: string) => {
	const baseSlug = slugify(title, { lower: true, strict: true })
	let slug = baseSlug
	let counter = 1

	while (
		await prisma.post.findUnique({
			where: { slug },
			select: { id: true },
		})
	) {
		slug = `${baseSlug}-${counter}`
		counter++
	}

	return slug
}
