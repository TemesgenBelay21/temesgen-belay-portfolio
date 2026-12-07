import Hero from '../components/sections/Hero'
import AboutPreview from '../components/sections/AboutPreview'
import FeaturedProjects from '../components/sections/FeaturedProjects'
import SkillsSnapshot from '../components/sections/SkillsSnapshot'
import ExperienceSnapshot from '../components/sections/ExperienceSnapshot'
import EducationSnapshot from '../components/sections/EducationSnapshot'
import ContactInvite from '../components/sections/ContactInvite'
import usePageTitle from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <SkillsSnapshot />
      <ExperienceSnapshot />
      <EducationSnapshot />
      <ContactInvite />
    </>
  )
}
