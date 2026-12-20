import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const chat: ComponentDoc = {
  slug: 'chat',
  name: 'Chat',
  group: 'Display',
  summary:
    'Messages, a typing indicator and a composer. Messages from one side group and rise in from their side, the dots wave while the other side writes, and the send button wakes up once there is text.',
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-chat" role="log" aria-live="polite" aria-label="Conversation with Mira Kale">
  <div class="cz-message" data-from="them"><span class="cz-sr">Mira Kale: </span>The release notes for Harbor 2.4 are ready.</div>
  <div class="cz-message" data-from="them"><span class="cz-sr">Mira Kale: </span>Could you read them before Friday?</div>
  <div class="cz-message" data-from="me"><span class="cz-sr">You: </span>Yes, you will have my notes by Thursday.</div>
</div>
<form class="cz-composer">
  <textarea rows="1" placeholder="Write a message" aria-label="Message"></textarea>
  <button type="submit" class="cz-button" data-variant="solid" data-icon aria-label="Send" disabled>${svg('arrow-up')}</button>
</form>`,
      react: `
import { useState } from 'react';
import { Chat, ChatComposer, ChatMessage } from './crumza/components/chat';

const labels = { message: 'Message', send: 'Send', placeholder: 'Write a message' };

export function Example() {
  const [messages, setMessages] = useState<{ id: number; from: 'me' | 'them'; text: string }[]>([
    { id: 1, from: 'them', text: 'The release notes for Harbor 2.4 are ready.' },
    { id: 2, from: 'them', text: 'Could you read them before Friday?' },
    { id: 3, from: 'me', text: 'Yes, you will have my notes by Thursday.' },
  ]);
  const send = (text: string): void => {
    setMessages((all) => [...all, { id: all.length + 1, from: 'me', text }]);
  };
  return (
    <>
      <Chat aria-label="Conversation with Mira Kale">
        {messages.map((message) => (
          <ChatMessage key={message.id} from={message.from}>
            <span className="cz-sr">{message.from === 'me' ? 'You: ' : 'Mira Kale: '}</span>
            {message.text}
          </ChatMessage>
        ))}
      </Chat>
      <ChatComposer labels={labels} onSend={send} />
    </>
  );
}`,
    },
    {
      title: 'Typing',
      description:
        'While the other side writes, put the dots at the end of the log, and take them out when their message arrives. Say who is writing in words a screen reader reads as the dots arrive: a <code>cz-sr</code> span after the dots, or <code>label</code> in React.',
      layout: 'stack',
      html: `
<div class="cz-chat" role="log" aria-live="polite" aria-label="Conversation with Jon Silva">
  <div class="cz-message" data-from="me"><span class="cz-sr">You: </span>Is the Harbor build passing again?</div>
  <div class="cz-typing"><i></i><i></i><i></i><span class="cz-sr">Jon Silva is typing</span></div>
</div>`,
      react: `
import { Chat, ChatMessage, ChatTyping } from './crumza/components/chat';

export function Example() {
  return (
    <Chat aria-label="Conversation with Jon Silva">
      <ChatMessage from="me">
        <span className="cz-sr">You: </span>
        Is the Harbor build passing again?
      </ChatMessage>
      <ChatTyping label="Jon Silva is typing" />
    </Chat>
  );
}`,
    },
  ],
  props: [
    {
      name: 'from (ChatMessage)',
      html: 'data-from',
      values: 'me, them',
      description:
        'Who sent it: <code>me</code> on the far side, in the primary tone, or <code>them</code> on the near side. Messages in a row from one side group together.',
    },
    {
      name: 'label (ChatTyping)',
      html: '.cz-sr in .cz-typing',
      values: 'Text',
      description:
        "Who is writing, in the page's language, such as Jon Silva is typing: words that only screen readers read.",
    },
    {
      name: 'labels (ChatComposer)',
      html: 'aria-label, placeholder',
      values: '{ message, send, placeholder }',
      description:
        "The composer's words, in the page's language: <code>message</code> names the box, <code>send</code> the send button, and <code>placeholder</code>, if given, shows in the empty box. In plain HTML they are your markup.",
    },
    {
      name: 'onSend (ChatComposer)',
      html: 'cz:send',
      values: '(text: string) => void',
      description:
        'Called with the text, trimmed, when Enter or the send button sends it. The box then empties and focus returns to it.',
    },
  ],
  html: [
    'Write the log with <code>role="log"</code> and <code>aria-live="polite"</code>, which <code>Chat</code> adds itself in React, and name it with <code>aria-label</code>.',
    '<code>enhance()</code> wires every <code>form.cz-composer</code> and every <code>.cz-chat</code>.',
    'Sending fires <code>cz:send</code> on the form, bubbling, with <code>{ text }</code>, the text trimmed; the box then empties and focus returns to it. Add the message yourself: append a <code>.cz-message</code> to the log, and it rises in.',
    '<code>composer(form)</code> wires one composer and <code>chatLog(root)</code> one log; each returns a function that undoes it.',
    'A log stays at its end as it grows: a new message glides into view, and text streaming into the last message, an image that loads or a change of size keep it at the end at once, so a streamed reply never lags. It opens at its end, so a log that starts with history shows the latest message. It stops when the reader scrolls away from the end, by wheel, finger, keys or scrollbar, or moves focus into an earlier message, and follows again once they are back within 48 px of it. Its own scrolling never stops it, so a second message that arrives during the glide is followed too.',
    'While it overflows, the log takes <code>tabindex="0"</code>, so the keyboard can reach it and scroll it, and gives it up again once it fits; a <code>tabindex</code> you write yourself is left alone. Focused, it takes a tint of the focus tone.',
  ],
  keyboard: [
    ['Enter', 'Sends the message. While an input method is still composing text, Enter commits the text instead.'],
    ['Shift+Enter', 'Starts a new line.'],
    [
      'Arrow keys, Page Up, Page Down, Home, End or Space',
      'With focus in the log, which Tab reaches while it overflows, scroll it as usual. Scrolled away from the end, the log stops following new messages until you are back at the end.',
    ],
  ],
  accessibility: [
    'The log is <code>role="log"</code> with <code>aria-live="polite"</code>, so screen readers read new messages as they arrive, without cutting in. Name it with <code>aria-label</code>.',
    'Which side a message sits on is only visual. Start each message with who sent it, in a <code>cz-sr</code> span that only screen readers read, as the examples do.',
    'The typing dots carry their words in a <code>cz-sr</code> span, such as Jon Silva is typing, which the log reads out as the dots arrive. The dots themselves are decoration.',
    "Name the box and the send button in the page's language: <code>aria-label</code> in HTML, <code>labels</code> in React. The button stays disabled while the box is empty.",
    'When the system asks for less motion, messages fade in without moving and the dots pulse slowly in place.',
  ],
  notes: [
    'Messages in a row from one side group: the corners between them tighten, and a change of side leaves a little more room.',
    'A new message rises in by CSS alone, in React and plain HTML alike. The box grows with its text up to 140 px, then scrolls.',
    "The composer's words are the page's own: <code>labels</code> in React, your markup in plain HTML. Disposed, the composer leaves its send button as it found it.",
    'The send button is a <a href="/docs/components/button/">button</a>, so the CLI adds button with chat.',
  ],
  mistakes: [
    'Typing dots named only with <code>aria-label</code> on their <code>div</code> are read by few screen readers, since a <code>div</code> has no role to carry a name; put the words in a <code>cz-sr</code> span inside, or use <code>label</code> in React.',
    '<code>cz:send</code> bubbles, so a listener on the page hears every composer on it; check <code>event.target</code> when there is more than one.',
  ],
};
