'use client';

import { useRef } from 'react';
import { HOME_CONTAINER } from '../constants/styles';
import { scrollFeatureRail } from '../utils/railScroll';

export function WhatsAppShowcase() {
  const railRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="py-[112px] max-[560px]:py-[72px] bg-violet text-white"
      id="whatsapp"
      aria-labelledby="whatsapp-title"
    >
      <div
        className={`${HOME_CONTAINER} bg-white/[0.055] border border-white/[0.18] rounded-[32px] max-[800px]:rounded-[24px] pt-[64px] px-[64px] pb-[48px] max-[800px]:py-[40px] max-[800px]:px-[28px] max-[560px]:pt-[32px] max-[560px]:px-[20px] max-[560px]:pb-[36px] overflow-hidden`}
      >
        <div className="flex max-[560px]:block items-end max-[800px]:items-start justify-between gap-[24px] mb-[48px] max-[800px]:mb-[30px]">
          <div className="max-w-[710px]">
            <div className="text-[#D8B6FF] text-[12px] font-semibold tracking-[0.12em] uppercase mb-[16px]">
              WhatsApp Business
            </div>
            <h2
              id="whatsapp-title"
              className="text-[clamp(30px,3.2vw,44px)] max-[800px]:text-[32px] max-[560px]:text-[29px] font-semibold mb-[20px]"
            >
              A new enquiry? Keep the conversation moving.
            </h2>
            <p className="text-[15px] max-[560px]:text-[13px] text-border max-w-[630px] m-0">
              Manage customer chats, send updates to the right contacts, and automate the follow-up
              where it helps.
            </p>
          </div>
          <div
            className="flex gap-[8px] shrink-0 max-[560px]:mt-[20px]"
            aria-label="WhatsApp Business feature cards"
          >
            <button
              type="button"
              id="wa-feature-prev"
              aria-label="Previous WhatsApp features"
              className="w-[44px] h-[44px] rounded-full border border-white/[0.35] bg-transparent text-white text-[20px] leading-none hover:bg-white/[0.12] hover:border-white"
              onClick={() => scrollFeatureRail(railRef.current, -1)}
            >
              ←
            </button>
            <button
              type="button"
              id="wa-feature-next"
              aria-label="Next WhatsApp features"
              className="w-[44px] h-[44px] rounded-full border border-white/[0.35] bg-transparent text-white text-[20px] leading-none hover:bg-white/[0.12] hover:border-white"
              onClick={() => scrollFeatureRail(railRef.current, 1)}
            >
              →
            </button>
          </div>
        </div>

        <div
          className="flex gap-[24px] overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-pl-[2px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-[4px]"
          id="wa-feature-rail"
          aria-label="WhatsApp Business features"
          tabIndex={0}
          ref={railRef}
        >
          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.13] before:-rotate-[8deg] bg-[radial-gradient(circle_at_22%_10%,rgba(225,41,104,.34),transparent_48%),radial-gradient(circle_at_85%_90%,rgba(126,27,241,.26),transparent_50%),#453A69]"
              aria-label="Illustrative WhatsApp broadcast setup"
            >
              <div className="absolute z-[1] top-[35px] left-[32px] w-[316px] max-[560px]:left-[20px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-40px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_12px_24px_rgba(23,21,31,.16)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  New broadcast <span className="font-normal text-muted text-[9px]">Draft</span>
                </div>
                <div className="grid gap-[5px] py-[10px] border-b border-divider">
                  <span className="text-[8px] text-secondary">Message template</span>
                  <b className="flex justify-between items-center font-medium text-[10px]">
                    Customer update <i className="not-italic text-purple">⌄</i>
                  </b>
                </div>
                <div className="grid gap-[5px] py-[10px] border-b border-divider">
                  <span className="text-[8px] text-secondary">Audience</span>
                  <b className="flex justify-between items-center font-medium text-[10px]">
                    Selected contacts <i className="not-italic text-purple">⌄</i>
                  </b>
                </div>
                <div className="flex items-center gap-[7px] pt-[10px] text-[9px]">
                  <span className="flex pl-[3px]">
                    <i className="w-[14px] h-[14px] rounded-full border-2 border-white bg-purple-soft -ml-[3px]" />
                    <i className="w-[14px] h-[14px] rounded-full border-2 border-white bg-[#FCE3ED] -ml-[3px]" />
                    <i className="w-[14px] h-[14px] rounded-full border-2 border-white bg-[#FFF0DE] -ml-[3px]" />
                  </span>
                  <b className="font-medium">Review recipients</b>
                  <small className="text-muted ml-auto text-[8px]">Only eligible contacts</small>
                </div>
                <div className="flex justify-between items-center gap-[8px] pt-[14px] text-secondary text-[9px]">
                  <span>Schedule or send</span>
                  <span className="inline-flex items-center justify-center bg-purple text-white rounded-[8px] text-[9px] font-semibold min-h-[27px] px-[12px] whitespace-nowrap">
                    Review broadcast
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px] text-white">Broadcasts</h3>
              <p className="text-[13px] leading-[1.75] text-border m-0 max-w-[350px]">
                Send approved messages to selected contacts when your WhatsApp Business account is
                ready.
              </p>
            </div>
          </article>

          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.13] before:-rotate-[8deg] bg-[radial-gradient(circle_at_86%_10%,rgba(126,27,241,.36),transparent_46%),radial-gradient(circle_at_12%_80%,rgba(51,61,240,.18),transparent_52%),#454162]"
              aria-label="Illustrative customer conversation and contact context"
            >
              <div className="absolute z-[1] top-[32px] left-[32px] w-[316px] max-[560px]:left-[20px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-40px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_12px_24px_rgba(23,21,31,.16)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  Conversations <span className="font-normal text-muted text-[9px]">Inbox</span>
                </div>
                <div className="bg-base rounded-[9px] p-[10px] mt-[12px]">
                  <div className="flex gap-[8px] items-center border-b border-divider pb-[9px]">
                    <span className="w-[27px] h-[27px] bg-purple-soft rounded-full grid place-items-center text-purple font-semibold">
                      A
                    </span>
                    <span>
                      <b className="block text-[10px]">Customer enquiry</b>
                      <small className="block text-[8px] text-secondary">From Meta ad · New</small>
                    </span>
                  </div>
                  <div className="max-w-[82%] w-max py-[7px] px-[9px] rounded-[8px] text-[9px] mt-[10px] bg-white">
                    Hi, is this available?
                  </div>
                  <div className="max-w-[82%] w-max py-[7px] px-[9px] rounded-[8px] text-[9px] mt-[10px] bg-purple-soft ml-auto">
                    Yes. How can we help?
                  </div>
                  <div className="bg-white border border-border text-muted rounded-[7px] p-[7px] mt-[10px] text-[8px] flex justify-between">
                    Write a reply <span className="text-purple">➤</span>
                  </div>
                </div>
                <div className="flex justify-between pt-[10px] text-secondary text-[9px]">
                  Contact history <span className="text-purple">View details →</span>
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px] text-white">Live conversations</h3>
              <p className="text-[13px] leading-[1.75] text-border m-0 max-w-[350px]">
                See customer replies and contact history together, so your team can pick up the chat.
              </p>
            </div>
          </article>

          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.13] before:-rotate-[8deg] bg-[radial-gradient(circle_at_18%_10%,rgba(126,27,241,.35),transparent_46%),radial-gradient(circle_at_85%_80%,rgba(225,41,104,.2),transparent_52%),#40335F]"
              aria-label="Illustrative WhatsApp follow-up flow builder"
            >
              <div className="absolute z-[1] top-[28px] left-[32px] w-[316px] max-[560px]:left-[20px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-40px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_12px_24px_rgba(23,21,31,.16)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  Flow builder <span className="font-normal text-muted text-[9px]">Draft</span>
                </div>
                <div className="flex flex-col items-center bg-base rounded-[8px] p-[11px] mt-[12px]">
                  <div className="w-[185px] bg-white border border-border rounded-[8px] py-[6px] px-[10px] grid gap-[2px]">
                    <small className="text-purple text-[8px]">Start</small>
                    <b className="text-[9px]">New enquiry</b>
                  </div>
                  <span className="text-[14px] leading-[18px] text-purple">↓</span>
                  <div className="w-[185px] bg-white border border-purple rounded-[8px] py-[6px] px-[10px] grid gap-[2px]">
                    <small className="text-purple text-[8px]">Send</small>
                    <b className="text-[9px]">Reply with a message</b>
                  </div>
                  <span className="text-[14px] leading-[18px] text-purple">↓</span>
                  <div className="w-[185px] bg-white border border-border rounded-[8px] py-[6px] px-[10px] grid gap-[2px]">
                    <small className="text-purple text-[8px]">Do</small>
                    <b className="text-[9px]">Assign to team</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px] text-white">Automations</h3>
              <p className="text-[13px] leading-[1.75] text-border m-0 max-w-[350px]">
                Build a flow for routine replies, follow-ups and the moments that need a person.
              </p>
            </div>
          </article>

          <article className="flex-[0_0_380px] max-[800px]:basis-[min(78vw,380px)] max-[560px]:basis-[min(82vw,360px)] min-w-0 snap-start">
            <div
              className="relative h-[300px] max-[560px]:h-[280px] overflow-hidden rounded-[12px] isolate before:content-[''] before:absolute before:inset-[auto_-20%_-45%_-20%] before:h-[70%] before:rounded-[50%] before:bg-white/[0.13] before:-rotate-[8deg] bg-[radial-gradient(circle_at_80%_12%,rgba(250,142,26,.29),transparent_46%),radial-gradient(circle_at_10%_85%,rgba(225,41,104,.2),transparent_52%),#4A3A61]"
              aria-label="Illustrative WhatsApp message template library"
            >
              <div className="absolute z-[1] top-[35px] left-[32px] w-[316px] max-[560px]:left-[20px] max-[560px]:top-[30px] max-[560px]:w-[calc(100%-40px)] bg-white border border-border rounded-[15px] p-[15px] shadow-[0_12px_24px_rgba(23,21,31,.16)] text-ink text-[11px] leading-[1.4]">
                <div className="flex justify-between items-center gap-[8px] font-semibold text-[12px] pb-[12px] border-b border-divider">
                  Message templates <span className="font-normal text-muted text-[9px]">Library</span>
                </div>
                <div className="flex gap-[17px] mt-[13px] mb-[3px] border-b border-divider text-[9px] text-secondary">
                  <b className="pb-[9px] text-purple border-b-2 border-purple">Approved</b>
                  <span className="pb-[9px]">Pending</span>
                  <span className="pb-[9px]">Drafts</span>
                </div>
                <div className="flex items-center justify-between gap-[10px] border-b border-divider py-[11px]">
                  <span className="grid gap-[3px]">
                    <b className="text-[10px]">Appointment reminder</b>
                    <small className="text-[8px] text-secondary">Utility · English</small>
                  </span>
                  <em className="text-[8px] not-italic text-success bg-success-bg rounded-[4px] py-[4px] px-[6px]">
                    Approved
                  </em>
                </div>
                <div className="flex items-center justify-between gap-[10px] border-b border-divider py-[11px]">
                  <span className="grid gap-[3px]">
                    <b className="text-[10px]">Customer follow-up</b>
                    <small className="text-[8px] text-secondary">Marketing · English</small>
                  </span>
                  <em className="text-[8px] not-italic text-success bg-success-bg rounded-[4px] py-[4px] px-[6px]">
                    Approved
                  </em>
                </div>
                <div className="flex justify-between items-center gap-[8px] pt-[14px] text-secondary text-[9px]">
                  <span>Use approved templates</span>
                  <span className="inline-flex items-center justify-center bg-purple text-white rounded-[8px] text-[9px] font-semibold min-h-[27px] px-[12px] whitespace-nowrap">
                    Create template
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-[22px] px-[6px] pb-0 max-[560px]:px-[2px]">
              <h3 className="text-[19px] font-semibold mb-[10px] text-white">Message templates</h3>
              <p className="text-[13px] leading-[1.75] text-border m-0 max-w-[350px]">
                Create WhatsApp message templates for review, then use approved ones in the right
                journey.
              </p>
            </div>
          </article>
        </div>

        <div className="py-[30px] border-t border-white/[0.22] mt-[52px] max-[560px]:mt-[32px] flex max-[800px]:block justify-between gap-[24px] items-center">
          <strong className="text-[17px]">Where ads meet WhatsApp</strong>
          <p className="text-border m-0 max-[800px]:mt-[8px] max-w-[650px] text-[13px]">
            <strong>Click to WhatsApp ads</strong> are Meta ads that open a chat. A WhatsApp
            broadcast is a separate message sent to selected contacts; it is not a paid ad.
          </p>
        </div>
        <p className="text-border text-[13px] leading-[1.9] mt-[22px] max-[560px]:mt-[18px] mb-0 max-w-[880px]">
          <strong className="text-white">WhatsApp lead follow-up automation</strong> helps with
          routine steps after a customer gets in touch. WhatsApp Business messaging features depend
          on account setup and approval.
        </p>
      </div>
    </section>
  );
}
