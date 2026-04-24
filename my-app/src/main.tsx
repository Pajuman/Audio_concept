import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {VoiceoverTextBox} from './VoiceoverTextBoxProps .tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VoiceoverTextBox
  text="Pojišťovny jsou instituce, které poskytují ochranu proti finančním ztrátám. Fungují na principu sdílení rizika, čili že lidé platí pravidelné pojistné, které se shromažďuje do jednoho velkého fondu.

• Pokud někdo utrpí pojištěnou událost, jako je dopravní nehoda, požár nebo nemoc, pojišťovna pokryje vzniklé náklady.
• Pojištěními mohou být zdraví, život, auta, domy a podnikání.
• Cílem pojišťoven je chránit lidi a firmy před nečekanými finančními problémy a zajistit stabilitu a jistotu.
• Každá pojišťovna hodnotí rizika klienta a stanovuje výši pojistného.
• Na základě smlouvy pojišťovna vyplatí poškozenému klientovi kompenzaci."
  duration={43000*0.95}
  audioSrc="/audio/download.mp4"
  area={{
    x: 470,
    y: 100,
    width: 950,
    height: 700,
    zIndex: 50,
  }}
/>
<img src="../public/images/deda.png" alt="" />
  </StrictMode>,
)
