import DevelopmentCaseStudy from '../../components/DevelopmentCaseStudy'
import content from '../../data/ai-cases/ask-ollie.json'
import domains from '../../data/case-domain-transfer/ask-ollie.json'

export default function AskOllie() {
  return <DevelopmentCaseStudy content={content} domains={domains} />
}
