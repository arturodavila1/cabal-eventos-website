---
name: Sanitizing contact info from client briefs
description: How to handle non-ASCII characters in emails/contact details supplied verbatim in a client brief.
---

When a business brief gives an email address with an accented character (e.g. "atención.cabal@gmail.com"), treat it as a typo, not literal data to preserve. Standard email local-parts (especially on gmail.com and most providers) don't support accented Latin characters, so a `mailto:` link built with the accented form is invalid/unreliable.

**How to apply:** Strip diacritics for anything that has to function as a real link (mailto, tel, form action) — e.g. "atencion.cabal@gmail.com" — and note the substitution explicitly when reporting back to the user, so they can confirm the real inbox address. Don't silently "fix" other literal brief content this way (copy, names, addresses) — this applies narrowly to technical identifiers that must be valid to work (emails, URLs, phone numbers).
