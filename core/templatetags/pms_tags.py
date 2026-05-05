from django import template
from django.utils.safestring import mark_safe

register = template.Library()


@register.simple_tag
def status_badge(status):
    """Renders a styled status badge based on patient status."""
    status = status.lower()
    classes = {
        'active': 'badge-green',
        'new': 'badge-blue',
        'inactive': 'badge-amber',
    }
    badge_class = classes.get(status, 'badge-blue')
    return mark_safe(f'<span class="badge {badge_class}">{status.title()}</span>')


@register.filter
def first_chars(value):
    """Returns the first characters of first and last name (initials)."""
    if not value:
        return ''
    parts = value.split()
    if len(parts) >= 2:
        return f'{parts[0][0]}{parts[1][0]}'.upper()
    return value[0].upper()
