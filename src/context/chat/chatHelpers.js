/**
 * @file chatHelpers.js
 * @description Pure channel classification and addressing-mode helpers shared by ChatContext and UI consumers.
 */

export const isTeamChannel = (channel) => {
  if (!channel) return false;
  return channel.type === 'group' ||
         Boolean(channel.groupId) ||
         (typeof channel.id === 'string' && channel.id.startsWith('group_')) ||
         (Array.isArray(channel.characterMembers) && channel.characterMembers.length > 0);
};

export const isStandardChannel = (channel) => {
  if (!channel) return false;
  return channel.type === 'public' ||
         (typeof channel.id === 'string' && channel.id.startsWith('public_')) ||
         channel.type === 'standard' ||
         (typeof channel.id === 'string' && channel.id.startsWith('standard_'));
};

export const getChannelAddressingMode = (channel) => {
  if (!channel) return 'operator';
  if (channel.addressingMode === 'persona' || channel.addressingMode === 'operator') {
    if (isTeamChannel(channel)) return 'persona';
    return channel.addressingMode;
  }
  if (isTeamChannel(channel)) return 'persona';
  if (channel.type === 'direct' || (typeof channel.id === 'string' && channel.id.startsWith('dm_'))) {
    if (channel.recipientType === 'character' || Boolean(channel.targetPersona) || (typeof channel.id === 'string' && channel.id.startsWith('dm_char_'))) {
      return 'persona';
    }
    return 'operator';
  }
  if (channel.type === 'persona_log' || (typeof channel.id === 'string' && channel.id.startsWith('persona_log_'))) {
    return 'persona';
  }
  return 'operator';
};
