import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Index from '../../app/pages/index.vue'

describe('Homepage', () => {
  it('should render the h1 title', async () => {
    const wrapper = await mountSuspended(Index)
    expect(wrapper.find('h1').text()).toBe('The perfect pair for your plate.')
  })

  it('should render the feature cards', async () => {
    const wrapper = await mountSuspended(Index)
    // There should be 3 feature cards based on our refactor
    const featureCards = wrapper.findAll('.feature-card')
    expect(featureCards.length).toBe(3)
    expect(featureCards[0].text()).toContain('Discover new flavours')
  })

  it('should render the combo cards', async () => {
    const wrapper = await mountSuspended(Index)
    // There should be 3 combo cards based on our refactor
    const comboCards = wrapper.findAll('.combo-card')
    expect(comboCards.length).toBe(3)
    expect(comboCards[0].text()).toContain('Marmite & Cheese')
  })
})
