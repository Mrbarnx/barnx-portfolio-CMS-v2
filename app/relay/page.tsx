import Link from 'next/link';
import s from './relay.module.css';

export const metadata = {title:'Barnx Relay · Windows setup',description:'Keep useful links, files and the reason you saved them together on your PC.',alternates:{canonical:'/relay'}};
export default function Relay(){
 return <main className={s.page}>
   <Link href="/apps">← Product index</Link>
   <div className={s.hero}>
    <section>
     <small>BARNX RELAY / WINDOWS PILOT</small>
     <h1>Save the idea.<br/><em>Keep the why.</em></h1>
     <p>Ever found a saved clip and forgotten what you wanted to try? Keep your note beside the source and turn it into a short study brief on your PC.</p>
     <a className={s.action} href="#setup">See the setup offer ↓</a>
    </section>
    <div className={s.demo} aria-label="Illustrative example">
      <article><small>01 / YOUR NOTE</small><b>“How does this title enter so smoothly?”</b><span>Title reveal · MP4</span></article>
      <article><small>02 / STUDY BRIEF EXAMPLE</small><b>Compare the first and last frames.</b><span>Next experiment</span>Try a slower finish on the last word. Compare it with the original at normal speed.</article>
    </div>
   </div>
   <section id="setup" className={s.setup}>
    <div><small>PERSONAL WINDOWS SETUP</small><h2>One PC. One setup.</h2>
    <p>We check compatibility, configure the local inbox together and walk through one of your own files. You leave with a repeatable way to capture, review and find the next idea.</p></div>
    <div><small>PROPOSED PILOT PRICE</small><h2>$49 <span>USD once</span></h2>
    <p>No monthly Relay fee. Request a compatibility check before booking. No payment today.</p>
    <a className={s.action} href="mailto:mrbarnx@gmail.com?subject=Barnx%20Relay%20pilot&body=I%20use%20Windows%20version%20...%20and%20I%20want%20to%20study%20...">Ask about my PC ↗</a></div>
   </section>
   <section className={s.faq}><h2>Before you join</h2>
   <details><summary>What can I save?</summary>Notes, screenshots, files and accessible public HTTPS links. Some websites block downloads. Use a file you have permission to study when a link cannot be read.</details>
   <details><summary>Can I send things from my phone?</summary>Telegram delivery is being tested separately. The pilot offer covers local Windows setup. Your PC must be running to process items.</details>
   <details><summary>What stays on my computer?</summary>The local inbox stores your material and reports on your PC. Web requests reach the source website. Optional Telegram messages go through Telegram. Hosted storage and ongoing support are outside this setup.</details>
   </section>
   <footer><strong>Barnx Relay</strong><Link href="/apps">More apps ↗</Link><a href="mailto:mrbarnx@gmail.com">Contact ↗</a></footer>
 </main>
}
