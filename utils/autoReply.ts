import { AutoReplyStep } from '../types';

// Parse spintax: {option1|option2|option3}
export function parseSpintax(text: string): string {
  const regex = /\{([^{}]+)\}/g;
  return text.replace(regex, (match, content) => {
    const options = content.split('|');
    return options[Math.floor(Math.random() * options.length)];
  });
}

// Replace macros like {name}
export function replaceMacros(text: string, vars: Record<string, string>): string {
  let result = text;
  Object.entries(vars).forEach(([key, value]) => {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), value);
  });
  return result;
}

// Parse auto-reply script
export function parseAutoReplyScript(script: string): AutoReplyStep[] {
  const lines = script.trim().split('\n').filter(line => line.trim());
  const steps: AutoReplyStep[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('$sleep.')) {
      const seconds = parseFloat(trimmed.substring(7));
      steps.push({ type: 'sleep', value: seconds });
    } else if (trimmed === '$startTyping') {
      steps.push({ type: 'typing', value: 'start' });
    } else if (trimmed === '$stopTyping') {
      steps.push({ type: 'typing', value: 'stop' });
    } else if (trimmed === '$waitReply') {
      steps.push({ type: 'waitReply' });
    } else if (trimmed.startsWith('$image ')) {
      const caption = trimmed.substring(7);
      steps.push({ type: 'image', value: caption });
    } else if (trimmed === '$pwa') {
      steps.push({ type: 'pwa' });
    } else if (trimmed === '$push') {
      steps.push({ type: 'push' });
    } else {
      // Regular message
      steps.push({ type: 'message', value: trimmed });
    }
  }

  return steps;
}

// Auto-reply scripts by language
export const AUTO_REPLY_SCRIPTS: Record<string, string> = {
  ENG: `$sleep.1
$startTyping
$sleep.3
$stopTyping
{Hi|Hello|Hey, how are you{|? рџ‰}?}
$waitReply
$startTyping
$sleep.2
$stopTyping
$image me :3
$startTyping
$sleep.2
$stopTyping
$sleep.2
$pwa
$push`,
  
  DE: `$sleep.1
$startTyping
$sleep.3
$stopTyping
{Hallo|Hey|GrГјГџ dich}!
$waitReply
$startTyping
$sleep.2
$stopTyping
$image Ich :3
$pwa
$push`,
};


