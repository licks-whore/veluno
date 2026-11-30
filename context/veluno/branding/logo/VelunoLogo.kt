package com.veluno.app.ui.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp

/**
 * The Veluno logo — Canvas-drawn "V" stroke on a rounded tile, recreated from
 * the reference (`core/designsystem/Logo.kt`): rounded tile gradient
 * 0xFF111D38 → 0xFF04050A with an orange V gradient 0xFFFFC06E → 0xFFED5200.
 */
@Composable
fun VelunoLogo(modifier: Modifier = Modifier, size: androidx.compose.ui.unit.Dp = 84.dp) {
    Box(
        modifier = modifier
            .size(size)
            .clip(RoundedCornerShape(size / 4f))
            .background(Brush.linearGradient(listOf(Color(0xFF111D38), Color(0xFF04050A)))),
        contentAlignment = Alignment.Center,
    ) {
        Canvas(Modifier.size(size * 0.52f)) {
            val stroke = Stroke(
                width = this.size.width * 0.14f,
                cap = StrokeCap.Round,
                join = StrokeJoin.Round,
            )
            val brush = Brush.linearGradient(
                colors = listOf(Color(0xFFFFC06E), Color(0xFFED5200)),
                start = Offset(0f, 0f),
                end = Offset(this.size.width, this.size.height),
            )
            val path = Path().apply {
                moveTo(this@Canvas.size.width * 0.06f, this@Canvas.size.height * 0.08f)
                lineTo(this@Canvas.size.width * 0.5f, this@Canvas.size.height * 0.94f)
                lineTo(this@Canvas.size.width * 0.94f, this@Canvas.size.height * 0.08f)
                lineTo(this@Canvas.size.width * 0.68f, this@Canvas.size.height * 0.08f)
                lineTo(this@Canvas.size.width * 0.5f, this@Canvas.size.height * 0.55f)
                lineTo(this@Canvas.size.width * 0.32f, this@Canvas.size.height * 0.08f)
                close()
            }
            drawPath(path, brush, style = Stroke(width = stroke.width, cap = stroke.cap, join = stroke.join))
        }
    }
}
