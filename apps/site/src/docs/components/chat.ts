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
      <ChatComposer onSend={send} />
    </>
  );
}`,
    },
    {
      title: 'Typing',
      description:
        'While the other side writes, put the dots at the end of the log, and take them out when their message arrives. Say who is writing with <code>aria-label</code>.',
      layout: 'stack',
      html: `
<div class="cz-chat" role="log" aria-live="polite" aria-label="Conversation with Jon Silva">
  <div class="cz-message" data-from="me"><span class="cz-sr">You: </span>Is the Harbor build passing again?</div>
  <div class="cz-typing" aria-label="Jon Silva is typing"><i></i><i></i><i></i></div>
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
      <ChatTyping aria-label="Jon Silva is typing" />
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
    'Sending fires <code>cz:send</code> on the form, with <code>{ text }</code>, the text trimmed; the box then empties and focus returns to it. Add the message yourself: append a <code>.cz-message</code> to the log, and it rises in.',
    '<code>composer(form)</code> wires one composer and <code>chatLog(root)</code> one log; each returns a function that undoes it.',
    'A log follows new messages down while the reader is within 48 px of the bottom. Scrolled further up to read, it stays where it is.',
  ],
  keyboard: [
    ['Enter', 'Sends the message. While an input method is still composing text, Enter commits the text instead.'],
    ['Shift+Enter', 'Starts a new line.'],
  ],
  accessibility: [
    'The log is <code>role="log"</code> with <code>aria-live="polite"</code>, so screen readers read new messages as they arrive, without cutting in. Name it with <code>aria-label</code>.',
    'Which side a message sits on is only visual. Start each message with who sent it, in a <code>cz-sr</code> span that only screen readers read, as the examples do.',
    'Name the typing dots with <code>aria-label</code>, such as <code>Jon Silva is typing</code>.',
    'The box is labelled Message and the send button Send. The button stays disabled while the box is empty.',
    'When the system asks for less motion, messages fade in without moving and the dots pulse slowly in place.',
  ],
  notes: [
    'Messages in a row from one side group: the corners between them tighten, and a change of side leaves a little more room.',
    'A new message rises in by CSS alone, in React and plain HTML alike. The box grows with its text up to 140 px, then scrolls.',
    "In React the composer's words are fixed: Write a message, Message and Send. In plain HTML they are your markup.",
    'The send button is a <a href="/docs/components/button/">button</a>, so the CLI adds button with chat.',
  ],
};
