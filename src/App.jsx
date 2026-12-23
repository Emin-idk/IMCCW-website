import { useState } from 'react';
import { Container, Title, Text, Modal, Select, Accordion, Image, TextInput, Textarea, Divider, List, Group, SimpleGrid, Card, Stack, Box, Button } from '@mantine/core';

export default function App() {
  const [page, setPage] = useState('home');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);



  const services = [
    { name: 'Caulking & Sealants', desc: 'We seal expansion joints, window perimeters, and exterior seams to block wind, water, and temperature swings. Clean, flexible lines keep residential and commercial buildings looking sharp while cutting down on drafts and costly leaks.' },
    { name: 'Dampproofing', desc: 'We apply protective below-grade coatings that help block soil moisture from seeping into foundations and concrete walls. It’s an essential layer of defense for keeping basements and lower levels drier over time.' },
    { name: 'Fire-Caulking', desc: 'We fill penetrations around pipes, conduits, and wall assemblies with fire-rated sealants designed to slow the spread of flames and smoke. Proper firestopping helps compartmentalize buildings and keeps projects aligned with safety expectations.' },
    { name: 'Deck Coatings', desc: 'We coat balconies, walkways, and elevated decks with weather-tough finishes built to handle foot traffic and Colorado sun. The right system sheds water, resists wear, and gives outdoor spaces a cleaner, safer surface.' },
    { name: 'Liquid Waterproofing Membranes', desc: 'We roll seamless, fluid-applied barriers that hug tricky corners, drains, and transitions where sheet goods can struggle. That continuous seal helps lock out standing water and protect structural slabs underneath.' },
    { name: 'Epoxy Flooring', desc: 'We install durable epoxy systems that turn dull concrete garages, shops, and workspaces into tough, easy-to-clean floors. They resist stains, impacts, and daily grind while giving the room a crisp, finished look.' },
  ];

const photos = ['/unnamed.webp', '/unnamed (1).webp', '/unnamed (2).webp', '/unnamed (3).webp', '/unnamed (4).webp'];

  const reviews = [
    {
      name: 'Sam Neff',
      project: 'Waterproofing • Colorado',
      quote: "I can't recommend Ismet enough, he is very professional, courteous, communicative, and most importantly, does a wonderful job. He is very honest and his prices are fair, and won't try to upsell you or sell you anything you don't need. Definitely call Ismet for your waterproofing needs!",
    },
    {
      name: 'Jenna Alkumeidy',
      project: 'Waterproofing Windows • Colorado',
      quote: "Ismet did a great job helping to water proof windows that had been installed incorrectly in my basement. He visited the property several times to ensure work was done completely and correctly, as I had to have other contractors do work in the same area. He also offered fair pricing, left the work space very clean, and was respectful and kind to me on every visit. He really went above and beyond. A pleasure to work with, I would highly recommend his company!",
    },
    {
      name: 'Meg Guenin',
      project: 'Caulking • Colorado',
      quote: "I HIGHLY recommend IM (Colorado) Caulking and Waterproofing! Ismet caulked the entire side of my house at the foundation. He also caulked a crack along the brick by my basement window. His work was exceptional - lines perfectly straight and neat. The basement no longer has issues with moisture either! He gave me a quote that was very reasonable and stayed within the quote when the work was finished. If you have any caulking or waterproofing needs this is the company!!! I plan on having him do my patio next, he’s that good!",
    },
  ];



  return (
    <Box
      bg="#f4f3f1"
      mih="100vh"
      c="#1c1917"
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >

      <Box bg="#18181b" py="xl" style={{ borderBottom: '4px solid #c2410c' }}>
        <Container size="lg">
          <Group justify="space-between" align="flex-start" wrap="wrap" gap="md">
            <Box>
              <Title order={1} c="white">IM Colorado Caulking and Waterproofing L.L.C.</Title>
              <Text c="#d6a374" fw={600} mt={4}>Quality & affordability is our top priority!</Text>
            </Box>
            <Stack gap={4} align="flex-end">
              <Button
                component="a"
                href="tel:7202267225"
                color="orange"
                size="md"
                fw={700}
              >
                Call Now: 720-226-7225
              </Button>
              <Text size="xs" c="#a1a1aa">
                Direct dial on mobile devices
              </Text>
            </Stack>
          </Group>

          <Group mt="lg">
            <Button
              color="orange"
              variant={page === 'home' ? 'filled' : 'subtle'}
              c={page === 'home' ? 'white' : '#e4e4e7'}
              onClick={() => setPage('home')}
            >
              Home
            </Button>
            <Button
              color="orange"
              variant={page === 'contact' ? 'filled' : 'subtle'}
              c={page === 'contact' ? 'white' : '#e4e4e7'}
              onClick={() => setPage('contact')}
            >
              Contact Us
            </Button>
            <Button
              color="orange"
              variant={page === 'faq' ? 'filled' : 'subtle'}
              c={page === 'faq' ? 'white' : '#e4e4e7'}
              onClick={() => setPage('faq')}
            >
              FAQ
            </Button>
            <Button
              color="orange"
              variant={page === 'about' ? 'filled' : 'subtle'}
              c={page === 'about' ? 'white' : '#e4e4e7'}
              onClick={() => setPage('about')}
            >
              About Us
            </Button>
          </Group>
        </Container>
      </Box>
      <Box bg="#292524" py="sm" style={{ borderBottom: '1px solid #44403c' }}>
        <Container size="lg">
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xs">
            <Text size="sm" fw={600} c="#e7e5e4" ta="center">
              ✓ 20+ Years of Colorado Experience
            </Text>
            <Text size="sm" fw={600} c="#e7e5e4" ta="center">
              ✓ Residential &amp; Commercial Projects
            </Text>
            <Text size="sm" fw={600} c="#d6a374" ta="center">
              ✓ Free, No-Obligation Estimates
            </Text>
          </SimpleGrid>
        </Container>
      </Box>
       <Container size="lg" py="xl">
        <Stack gap="lg">
          {page === 'home' && (
            <Stack gap="lg">
              <Box>
                <Title order={2} mb="xs">Home</Title>
                <Text>At IM Colorado Caulking and Waterproofing L.L.C., we protect commercial and residential properties with comprehensive, high-performance waterproofing solutions. From precision caulking, sealants, and fire-caulking to dampproofing, deck coatings, liquid waterproofing membranes, and epoxy flooring, we deliver lasting craftsmanship at competitive prices.</Text>
              </Box>
              <Divider my="lg" size="sm" color="#d6d3d1" />
              <Box>
                <SimpleGrid cols={{ base: 2, sm: 5 }} spacing="sm" mb="lg">
                  {photos.map((src, index) => (
                    <Box
                      key={index}
                      onClick={() => setSelectedPhoto(src)}
                      style={{
                        cursor: 'pointer',
                        borderRadius: '8px',
                        border: '2px solid #d6d3d1',
                        overflow: 'hidden',
                        backgroundColor: 'white',
                      }}
                    >
                      <Image
                        src={src}
                        alt={`Project photo ${index + 1}`}
                        h={160}
                        fit="cover"
                      />
                    </Box>
                  ))}
                </SimpleGrid>

                <Modal
                  opened={Boolean(selectedPhoto)}
                  onClose={() => setSelectedPhoto(null)}
                  size="lg"
                  centered
                  title="Project Photo"
                >
                  {selectedPhoto && (
                    <Image src={selectedPhoto} radius="md" fit="contain" mah="75vh" />
                  )}
                </Modal>

                <Title order={2} mb="md">Our Services</Title>
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                  {services.map((s) => (
                    <Card key={s.name} withBorder padding="md" radius="md" bg="white" style={{ borderColor: '#d6d3d1' }}>
                      <Text fw={700} c="#1c1917">{s.name}</Text>
                      <Text size="sm" c="dimmed">{s.desc}</Text>
                    </Card>
                  ))}
                </SimpleGrid>
              </Box>

              <Divider my="md" size="sm" color="#d6d3d1" />
              
              <Box>
                <Title order={2} mb="xs">What Our Clients Say</Title>
                <Text size="sm" c="dimmed" mb="md">
                  Trusted by homeowners and commercial contractors across Colorado.
                </Text>

                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
                  {reviews.map((r, index) => (
                    <Card
                      key={index}
                      withBorder
                      padding="lg"
                      radius="md"
                      bg="white"
                      style={{
                        borderColor: '#d6d3d1',
                        borderTop: '3px solid #c2410c',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box>
                        <Text c="orange.6" fw={700} size="sm" mb="xs">
                          ★★★★★
                        </Text>
                        <Text size="sm" c="#1c1917" fs="italic" mb="md">
                          &ldquo;{r.quote}&rdquo;
                        </Text>
                      </Box>

                      <Box>
                        <Text fw={700} size="sm" c="#1c1917">
                          {r.name}
                        </Text>
                        <Text size="xs" c="#5c4033" fw={600}>
                          {r.project}
                        </Text>
                      </Box>
                    </Card>
                  ))}
                </SimpleGrid>
              </Box>

              <Divider my="md" size="sm" color="#d6d3d1" />

              <Card
                padding="xl"
                radius="md"
                bg="#292524"
                c="white"
                mt="md"
                style={{ borderLeft: '6px solid #c2410c' }}
              >
                <Group justify="space-between" align="center" wrap="wrap" gap="md">
                  <Box maw={600}>
                    <Title order={3} c="white">Need a Caulking or Waterproofing Estimate?</Title>
                    <Text size="sm" c="#d6d3d1" mt={4}>
                      We offer free, no-obligation quotes for residential and commercial projects anywhere in Colorado.
                    </Text>
                  </Box>
                  <Button
                    color="orange"
                    size="md"
                    fw={700}
                    onClick={() => {
                      setPage('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    Request a Free Estimate →
                  </Button>
                </Group>
              </Card>
            </Stack>
          )}

          {page === 'about' && (
            <Stack gap="md">
              <Box>
                <Title order={2} mb={4}>About Us</Title>
                <Text fs="italic" fw={500} c="dimmed">
                  Over Two Decades of Experience Protecting Colorado Properties
                </Text>
                <Divider my="lg" size="sm" color="#d6d3d1" />
              </Box>

              <Text>
                Founded on January 1, 2024, IM Colorado Caulking and Waterproofing L.L.C. was built on more than 20 years of hands-on industry experience. Before launching his own company, our founder (Ismet Mulalić) spent over two decades mastering commercial and residential waterproofing, sealants, and protective coatings across Colorado.
              </Text>

              <Text>
                After years of working alongside major contractors and seeing how much property owners were often overcharged for basic protection, he started IM Colorado Caulking and Waterproofing with a straightforward mission: deliver the highest quality craftsmanship in the industry at fair, honest, and unbeatable prices.
              </Text>

              <Box>
                <Divider my="lg" size="sm" color="#d6d3d1" />
                <Title order={3} mb="xs">Why Work With Us?</Title>
                <List spacing="xs">
                  <List.Item>
                    <Text span fw={700}>20+ Years of Proven Expertise:</Text> Decades of real-world field experience handling complex commercial buildings, foundations, decks, and residential properties.
                  </List.Item>
                  <List.Item>
                    <Text span fw={700}>Unmatched Value:</Text> You get top-tier materials and meticulous workmanship without inflated overhead or surprise markups.
                  </List.Item>
                  <List.Item>
                    <Text span fw={700}>Built for Colorado&apos;s Climate:</Text> From intense sun and freeze-thaw cycles to heavy snowmelt, we install durable barriers engineered to hold up year-round.
                  </List.Item>
                  <List.Item>
                    <Text span fw={700}>Direct Owner Accountability:</Text> Every project is handled with personal pride, clear communication, and attention to detail from start to finish.
                  </List.Item>
                </List>
              </Box>
              <Divider my="lg" size="sm" color="#d6d3d1" />
            <Text fw={700}>
              Ready to protect your property?{' '}
              <Text
                span
                c="orange.7"
                td="underline"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Contact us today
              </Text>{' '}
              for a free, no-obligation estimate anywhere in Colorado.
            </Text>
            </Stack>
          )}

 {page === 'faq' && (
            <Stack gap="md">
              <Title order={2}>Frequently Asked Questions</Title>
              <Text c="dimmed">Click any question below to see the answer.</Text>
              <Divider size="sm" color="#d6d3d1" />

              <Accordion variant="separated" radius="md">
                <Accordion.Item value="estimates">
                  <Accordion.Control fw={700}>
                    Do you offer free estimates, and why aren&apos;t fixed prices listed online?
                  </Accordion.Control>
                  <Accordion.Panel>
                    Yes! Every project has different surface prep, access, and material needs. We offer free, no-obligation estimates across Colorado so you get a fair, customized price without overpaying.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="areas">
                  <Accordion.Control fw={700}>
                    What areas of Colorado do you serve?
                  </Accordion.Control>
                  <Accordion.Panel>
                    We serve both residential and commercial properties across Colorado.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="weather">
                  <Accordion.Control fw={700}>
                    Can caulking and waterproofing be done in cold Colorado weather?
                  </Accordion.Control>
                  <Accordion.Panel>
                    Many commercial-grade sealants and waterproofing systems are engineered for cold-weather application, though certain coatings require specific surface temperatures. Reach out and we will let you know the best schedule for your project.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="dry-time">
                  <Accordion.Control fw={700}>
                    How long do epoxy floors or deck coatings take before we can walk on them?
                  </Accordion.Control>
                  <Accordion.Panel>
                    Most epoxy and deck coating systems allow light foot traffic within 24 hours and full vehicle or heavy use within 48 to 72 hours, depending on the product and weather.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="commercial">
                  <Accordion.Control fw={700}>
                    Do you handle both small home repairs and large commercial buildings?
                  </Accordion.Control>
                  <Accordion.Panel>
                    Yes. With over 20 years of field experience, we handle everything from residential windows, showers, and garages to full commercial buildings, expansion joints, and fire-caulking.
                  </Accordion.Panel>
                </Accordion.Item>
                                <Accordion.Item value="lifespan">
                  <Accordion.Control fw={700}>
                    How long does exterior caulking typically last in Colorado?
                  </Accordion.Control>
                  <Accordion.Panel>
                    With proper surface preparation and commercial-grade sealants built for Colorado&apos;s intense UV rays and freeze-thaw cycles, exterior caulking typically lasts 5 to 10 years before needing maintenance.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="dampproofing-vs-waterproofing">
                  <Accordion.Control fw={700}>
                    What is the difference between dampproofing and liquid waterproofing membranes?
                  </Accordion.Control>
                  <Accordion.Panel>
                    Dampproofing is a protective coating applied to below-grade foundations to block normal soil moisture, while liquid waterproofing membranes form a thicker, seamless rubberized barrier designed to stop standing water and hydrostatic pressure.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="fire-caulking">
                  <Accordion.Control fw={700}>
                    What is fire-caulking and when is it required?
                  </Accordion.Control>
                  <Accordion.Panel>
                    Fire-caulking uses specialized fire-rated sealants around pipes, wires, and wall joints to prevent flames and smoke from spreading between rooms or floors. It is commonly required by building codes for commercial properties, multi-family units, and attached garages.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="prep">
                  <Accordion.Control fw={700}>
                    Do I need to remove old caulking or prep the concrete before you arrive?
                  </Accordion.Control>
                  <Accordion.Panel>
                    No—our crew handles removing old failing sealant, cleaning joints, and prepping concrete surfaces so new materials bond properly. We only ask that personal items, vehicles, or patio furniture be moved away from the work area.
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="hours-scheduling">
                  <Accordion.Control fw={700}>
                    What are your business hours and how quickly can we schedule an estimate?
                  </Accordion.Control>
                  <Accordion.Panel>
                    We operate Monday through Friday from 6:00 AM to 5:00 PM (closed Saturday and Sunday). Call us at 720-226-7225, email us at mulalic43@comcast.net, or submit our Contact Us form, and we will follow up promptly to schedule your free estimate.
                  </Accordion.Panel>
                </Accordion.Item>

              </Accordion>

                            <Divider my="sm" color="#d6d3d1" />
              <Group justify="space-between" align="center" wrap="wrap" gap="sm">
                <Text fw={600} size="sm" c="#5c4033">
                  Still have questions about your project?
                </Text>
                <Button
                  variant="outline"
                  color="orange"
                  size="sm"
                  onClick={() => {
                    setPage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Ask Us or Request a Free Estimate →
                </Button>
              </Group>

            </Stack>
          )}

          {page === 'contact' && (
            <Stack gap="lg">
              <Title order={2}>Contact Us</Title>
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
                <Card withBorder padding="lg" radius="md" bg="white">
                  {submitted ? (
                    <Stack gap="sm">
                      <Title order={4}>Thank you for your response. ✨</Title>
                      <Text size="sm" c="dimmed">
                        We received your estimate request and will reach out soon.
                      </Text>
                      <Button variant="subtle" color="orange" onClick={() => setSubmitted(false)}>
                        ← Back
                      </Button>
                    </Stack>
                  ) : (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setSending(true);
                        const formData = new FormData(e.target);
                        formData.append('access_key', 'b806d4d4-dd99-4f4f-bbe0-0fadf5e7f91e');
                        formData.append('subject', 'New Estimate Form Submission from the IMCCW Website');

                        const res = await fetch(['https://', 'api.', 'web3forms', '.com/submit'].join(''), {

                          method: 'POST',
                          body: formData,
                        });
                        const data = await res.json();
                        setSending(false);
                        if (data.success) {
                          setSubmitted(true);
                        } else {
                          alert('Something went wrong. Please call 720-226-7225.');
                        }
                      }}
                    >
                      <Stack gap="md">
                        <TextInput name="name" label="Name" placeholder="Your first & last name" required />
                        <TextInput name="email" label="Email" type="email" placeholder="you@example.com" required />
                        <Select
                          name="service"
                          label="Service Needed"
                          placeholder="Choose a service"
                          data={[
                            'Caulking & Sealants',
                            'Dampproofing',
                            'Fire-Caulking',
                            'Deck Coatings',
                            'Liquid Waterproofing Membranes',
                            'Epoxy Flooring',
                            'Multiple Services / Not Sure',
                          ]}
                          required
                        />
                        <Textarea
                          name="message"
                          label="Message"
                          placeholder="Tell us about your project & the work you want us to do..."
                          minRows={4}
                          required
                        />
                        <TextInput name="phone" label="Phone number (recommended)" placeholder="###-###-####" />
                        <Button type="submit" color="orange" loading={sending}>
                          Request a Free Estimate
                        </Button>
                      </Stack>
                    </form>
                    )}
                  </Card>

                <Stack gap="md">
                 <Stack gap="xs" align="flex-start">
                 <Image
                   src="/Colorado.jpg"
                    alt="Colorado icon"
                    w={240}
                    h="auto"
                     radius="md"
                     fit="contain"
                     />
                     <Text fw={700} size="xl" c="#5c4033">
                     Proudly Serving All of Colorado!
                    </Text>
                    </Stack>
                    <Divider my="xs" size="sm" color="#d6d3d1" />


                     <Box>
                    <Text>
                      <Text span fw={700}>Email:</Text> mulalic43@comcast.net
                    </Text>
                    <Text>
                      <Text span fw={700}>Telephone:</Text> 720-226-7225
                    </Text>
                  </Box>

                  <Divider color="#d6d3d1" />

                  <Box>
                    <Title order={4} mb="xs">Hours</Title>
                    <List spacing="xs">
                      <List.Item>Monday-Friday: 6:00 AM – 5:00 PM</List.Item>
                      <List.Item>Saturday &amp; Sunday: Closed</List.Item>
                    </List>
                  </Box>
                </Stack>
              </SimpleGrid>
            </Stack>
          )}
        </Stack>
      </Container>

      {/* Matching Dark Footer */}
      <Box bg="#18181b" c="#e4e4e7" py="xl" mt="xl" style={{ borderTop: '4px solid #c2410c' }}>
        <Container size="lg">
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
            <Box>
              <Text fw={700} c="white" mb={4}>IM Colorado Caulking &amp; Waterproofing L.L.C.</Text>
              <Text size="sm" c="#d6a374">Serving Residential &amp; Commercial Properties Across Colorado</Text>
            </Box>

            <Box>
              <Text fw={700} c="white" mb={4}>Contact</Text>
              <Text size="sm">
                Phone: <Text component="a" href="tel:7202267225" c="#e4e4e7" td="underline">720-226-7225</Text>
              </Text>
              <Text size="sm">
                Email: <Text component="a" href="mailto:mulalic43@comcast.net" c="#e4e4e7" td="underline">mulalic43@comcast.net</Text>
              </Text>
            </Box>

            <Box>
              <Text fw={700} c="white" mb={4}>Business Hours</Text>
              <Text size="sm">Mon – Fri: 6:00 AM – 5:00 PM</Text>
              <Text size="sm">Sat – Sun: Closed</Text>
            </Box>
          </SimpleGrid>

          <Divider my="md" color="#27272a" />

          <Text size="xs" c="dimmed" ta="center">
            © {new Date().getFullYear()} IM Colorado Caulking and Waterproofing L.L.C. All rights reserved.
          </Text>
        </Container>
      </Box>
    </Box>
  );
}