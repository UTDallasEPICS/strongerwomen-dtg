// @vitest-environment nuxt
//
// Component test for the homepage (app/pages/homepage.vue). The app has no
// login, so the homepage is the entry point: Teacher goes to session setup and
// Student goes to the join page. navigateTo is mocked, so nothing is routed and
// no network request is made.

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import Homepage from '../../app/pages/homepage.vue'

const { navigateToMock } = vi.hoisted(() => ({ navigateToMock: vi.fn() }))

mockNuxtImport('navigateTo', () => navigateToMock)

describe('homepage (homepage.vue)', () => {
  beforeEach(() => {
    navigateToMock.mockClear()
  })

  it('sends the teacher to session setup', async () => {
    const wrapper = await mountSuspended(Homepage)

    const teacher = wrapper.findAll('button').find((b) => b.text() === 'Teacher')
    await teacher!.trigger('click')

    expect(navigateToMock).toHaveBeenCalledWith('/admin/setup')
  })

  it('sends the student to the join page', async () => {
    const wrapper = await mountSuspended(Homepage)

    const student = wrapper.findAll('button').find((b) => b.text() === 'Student')
    await student!.trigger('click')

    expect(navigateToMock).toHaveBeenCalledWith('/player/join')
  })
})
