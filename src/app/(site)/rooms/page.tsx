// Study rooms with a facility filter in the address.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// StudyHub's photo for the study rooms: the study hall at Campus Dunant (media library, no people in it).
const ROOMS_IMAGE = 'd0d5865e-07ab-4b20-86c3-039bd4cc23f9'

export const metadata: Metadata = {
  title: 'Study rooms',
  description: 'Find a quiet study space or group room across UGent campuses, by what it has.',
}

type Props = { searchParams?: Promise<{ facility?: string }> }

export default async function RoomsPage({ searchParams }: Props = {}) {
  const { facility = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })
  const choices = (await payload.find({ collection: 'facilities', sort: 'name', depth: 0, limit: 100 })).docs
  const chosen = choices.find((item) => item.slug === facility)
  const rooms = (
    await payload.find({
      collection: 'clinics',
      where: chosen ? { facilities: { in: [chosen.id] } } : {},
      sort: 'name',
      depth: 0,
      limit: 100,
    })
  ).docs
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: ROOMS_IMAGE } }, limit: 1 })).docs[0]

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Study rooms" intro="Find a quiet study space or group room across UGent campuses. Book a time slot first, so your spot is reserved." image={imageFrom(picture)} />

      <form method="get" className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="facility">Facility</Label>
          <NativeSelect id="facility" name="facility" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">Any facility</NativeSelectOption>
            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit">Show rooms</Button>
      </form>

      {/* A screen reader reads out how many rooms the filter left. */}
      <p role="status" className="font-semibold">
        {chosen ? `Study rooms with ${chosen.name}: ${rooms.length}` : `All study rooms: ${rooms.length}`}
      </p>

      {rooms.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">The study rooms open soon</p>
          <p>When they open, you can book a time slot here for your study session.</p>
        </Notice>
      ) : rooms.length === 0 ? (
        <Notice tone="warning" label="No room" className="max-w-3xl">
          <p>No study room has this facility yet.</p>
          <ButtonLink href="/rooms" variant="secondary" className="mt-2 w-fit">Show all study rooms</ButtonLink>
        </Notice>
      ) : (
        <ul className="grid gap-block md:grid-cols-2">
          {rooms.map((room) => (
            <li key={room.id} className="grid">
              <FramedCard title={room.name} href={`/rooms/${room.slug}`} accent="yellow" headingLevel="h2">
                <p className="font-semibold">
                  {formatWhen(room)}
                  {room.capacity ? ` · fits ${room.capacity} students` : ''}
                </p>
                <p>{room.summary}</p>
                <ButtonLink href={`/rooms/${room.slug}`} className="w-fit">Book a time slot</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
