import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const EPHEMERIDES_DECEMBRE = [
  { day: 1, month: 12, saintName: "Sainte Florence", saintNameShort: "Florence", description: "Martyre à Rome", tradition: "Début du calendrier de l'Avent", quote: "\"Chaque jour est une nouvelle chance\"" },
  { day: 2, month: 12, saintName: "Sainte Viviane", saintNameShort: "Viviane", description: "Ermite en Bretagne", tradition: "Préparation de Noël", quote: "\"La patience est une vertu\"" },
  { day: 3, month: 12, saintName: "Saint François-Xavier", saintNameShort: "François-Xavier", description: "Missionnaire jésuite", tradition: "Jour des missions", quote: "\"Partager c'est multiplier\"" },
  { day: 4, month: 12, saintName: "Sainte Barbara", saintNameShort: "Barbara", description: "Martyre à Nicéomédie", tradition: "Protection contre la foudre", quote: "\"Le courage face à l'adversité\"" },
  { day: 5, month: 12, saintName: "Saint Gérald", saintNameShort: "Gérald", description: "Abbé bénédictin", tradition: "Hospitalité monastique", quote: "\"Accueillir l'autre comme soi-même\"" },
  { day: 6, month: 12, saintName: "Saint Nicolas", saintNameShort: "Nicolas", description: "Patron des enfants", tradition: "Distribution de cadeaux aux enfants", quote: "\"La générosité illumine les coeurs\"" },
  { day: 7, month: 12, saintName: "Saint Ambroise", saintNameShort: "Ambroise", description: "Évêque de Milan", tradition: "Père de l'Église", quote: "\"La sagesse guide nos pas\"" },
  { day: 8, month: 12, saintName: "Immaculée Conception", saintNameShort: "Immaculée", description: "Fête mariale", tradition: "Prières à la Vierge Marie", quote: "\"La pureté du coeur\"" },
  { day: 9, month: 12, saintName: "Saint Pierre Fourier", saintNameShort: "Pierre Fourier", description: "Fondateur d'ordre", tradition: "Éducation des jeunes filles", quote: "\"L'éducation libère l'esprit\"" },
  { day: 10, month: 12, saintName: "Notre-Dame de Lorette", saintNameShort: "Lorette", description: "Pèlerinage marial", tradition: "Dévotion mariale", quote: "\"Le chemin de la foi\"" },
  { day: 11, month: 12, saintName: "Saint Daniel", saintNameShort: "Daniel", description: "Prophète biblique", tradition: "Sagesse et interprétation des songes", quote: "\"La sagesse vient d'en haut\"" },
  { day: 12, month: 12, saintName: "Sainte Jeanne de Chantal", saintNameShort: "Jeanne", description: "Fondatrice", tradition: "Ordre de la Visitation", quote: "\"Servir avec amour\"" },
  { day: 13, month: 12, saintName: "Sainte Lucie", saintNameShort: "Lucie", description: "Martyre de Syracuse", tradition: "Fête des lumières", quote: "\"La lumière dans l'obscurité\"" },
  { day: 14, month: 12, saintName: "Sainte Odile", saintNameShort: "Odile", description: "Patronne de l'Alsace", tradition: "Protection de la vue", quote: "\"Voir avec les yeux du coeur\"" },
  { day: 15, month: 12, saintName: "Sainte Ninon", saintNameShort: "Ninon", description: "Vierge et martyre", tradition: "Dévotion populaire", quote: "\"La simplicité du coeur\"" },
  { day: 16, month: 12, saintName: "Sainte Alice", saintNameShort: "Alice", description: "Religieuse cistercienne", tradition: "Vie monastique", quote: "\"La prière constante\"" },
  { day: 17, month: 12, saintName: "Saint Gaël", saintNameShort: "Gaël", description: "Abbé breton", tradition: "Tradition celtique", quote: "\"Les racines de la foi\"" },
  { day: 18, month: 12, saintName: "Saint Gatien", saintNameShort: "Gatien", description: "Évêque de Tours", tradition: "Évangélisation de la Touraine", quote: "\"Semer la bonne parole\"" },
  { day: 19, month: 12, saintName: "Saint Urbain", saintNameShort: "Urbain", description: "Pape et martyr", tradition: "Patron des vignerons", quote: "\"Le fruit de la patience\"" },
  { day: 20, month: 12, saintName: "Saint Théophile", saintNameShort: "Théophile", description: "Évêque d'Antioche", tradition: "Défenseur de la foi", quote: "\"Aimer Dieu par-dessus tout\"" },
  { day: 21, month: 12, saintName: "Saint Pierre Canisius", saintNameShort: "Pierre", description: "Jésuite et docteur", tradition: "Réforme catholique", quote: "\"La connaissance de la foi\"" },
  { day: 22, month: 12, saintName: "Sainte Francçoise-Xavier", saintNameShort: "Francçoise-Xavier", description: "Religieuse italienne", tradition: "Fondatrice d'ordre", quote: "\"Servir les plus pauvres\"" },
  { day: 23, month: 12, saintName: "Saint Armand", saintNameShort: "Armand", description: "Évêque de Maastricht", tradition: "Évangélisation des Flandres", quote: "\"Porter la lumière\"" },
  { day: 24, month: 12, saintName: "Sainte Adèle", saintNameShort: "Adèle", description: "Abbesse en Lorraine", tradition: "Veille de Noël", quote: "\"L'attente joyeuse\"" },
]

async function main() {
  console.log('🌱 Début du seed...')

  // Créer un utilisateur de test
  const hashedPassword = await bcrypt.hash('test123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'test@innov-boulon.fr' },
    update: {},
    create: {
      email: 'test@innov-boulon.fr',
      name: 'Utilisateur Test',
      password: hashedPassword,
      role: 'USER',
    },
  })

  console.log('✅ Utilisateur créé:', user.email)

  // Créer les éphémérides de décembre
  for (const ephemeride of EPHEMERIDES_DECEMBRE) {
    await prisma.calendrierEphemeride.upsert({
      where: {
        day_month: {
          day: ephemeride.day,
          month: ephemeride.month,
        },
      },
      update: ephemeride,
      create: ephemeride,
    })
  }

  console.log('✅', EPHEMERIDES_DECEMBRE.length, 'éphémérides créées')

  console.log('🎉 Seed terminé !')
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
