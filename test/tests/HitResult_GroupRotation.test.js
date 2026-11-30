/*
 * Paper.js - The Swiss Army Knife of Vector Graphics Scripting.
 * http://paperjs.org/
 *
 * Copyright (c) 2011 - 2020, Jürg Lehni & Jonathan Puckey
 * http://juerglehni.com/ & https://puckey.studio/
 *
 * Distributed under the MIT license. See LICENSE file for details.
 *
 * All rights reserved.
 *
 * Test: Hit-testing clipped groups after rotation.
 *
 * Hit-flow: group-rotate; clip-child; query-old; query-new; query-edge
 *
 * Ensures that after group rotation:
 *   1. Hit detection uses the current global position (not the old bounds)
 *   2. Points outside the clip group do not hit child objects
 */

import { describe } from 'vitest'
import paper, { Group, Path, Point } from 'paper'
import { equals, test } from '../helpers.js'

describe('HitResult Group Rotation', () => {
  test('hit-flow: group-rotate; clip-child; query-old; query-new; query-edge', () => {
    const clipRect = new Path.Rectangle({
      point: [100, 100],
      size: [400, 400],
      fillColor: null,
      clipMask: true
    })
    clipRect.name = 'clip'

    const icon = new Path.Rectangle({
      point: [250, 150],
      size: [80, 80],
      fillColor: '#336699'
    })
    icon.name = 'icon'

    const group = new Group([clipRect, icon])
    group.clipped = true
    group.name = 'group'

    const oldCenter = icon.bounds.center.clone()
    const oldPoint = new Point(oldCenter.x, oldCenter.y)

    group.rotate(45)

    const cos = Math.cos(Math.PI / 4)
    const sin = Math.sin(Math.PI / 4)
    const gcx = group.position.x
    const gcy = group.position.y
    const nx = gcx + (oldCenter.x - gcx) * cos - (oldCenter.y - gcy) * sin
    const ny = gcy + (oldCenter.x - gcx) * sin + (oldCenter.y - gcy) * cos
    const newPoint = new Point(nx, ny)

    const edgePoint = new Point(100, 300)

    const hitOld = paper.project.hitTest(oldPoint)
    equals(
      hitOld,
      null,
      'query-old: point at old position should not hit the moved icon'
    )

    const hitNew = paper.project.hitTest(newPoint)
    equals(
      hitNew && hitNew.item === icon,
      true,
      'query-new: point at new position should hit the icon'
    )

    const farOutside = new Point(-100, 300)
    equals(
      paper.project.hitTest(farOutside),
      null,
      'query-edge: point far outside the clip should not hit any child'
    )
  })
})
