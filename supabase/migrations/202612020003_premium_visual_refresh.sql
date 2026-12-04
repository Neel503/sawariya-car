-- Replace only the original seeded service photos with service-specific Unsplash images.
-- Images uploaded or selected later by an administrator are left untouched.
update public.services
set image='https://images.unsplash.com/photo-1769641156620-48f014424c4f?auto=format&fit=crop&w=1200&q=78'
where sort_order=1 and image like '%photo-1503376780353-7e6692767b70%';

update public.services
set image='https://images.unsplash.com/photo-1780558852669-1bd1ae615506?auto=format&fit=crop&w=1200&q=78'
where sort_order=2 and image like '%photo-1607860108855-64acf2078ed9%';

update public.services
set image='https://images.unsplash.com/photo-1569929712408-ed9914033d52?auto=format&fit=crop&w=1200&q=78'
where sort_order=3 and image like '%photo-1486262715619-67b85e0b08d3%';

update public.services
set image='https://images.unsplash.com/photo-1642075191572-9992f5f290c2?auto=format&fit=crop&w=1200&q=78'
where sort_order=4 and image like '%photo-1519641471654-76ce0107ad1b%';

update public.services
set image='https://images.unsplash.com/photo-1667893505867-c8bafac79dfc?auto=format&fit=crop&w=1200&q=78'
where sort_order=5 and image like '%photo-1619767886558-efdc259cde1a%';

update public.services
set image='https://images.unsplash.com/photo-1766650189458-bb0e7969ba5d?auto=format&fit=crop&w=1200&q=78'
where sort_order=6 and (image like '%photo-1487754180451-c456f719a1fc%' or image like '%photo-1486262715619-67b85e0b08d3%');

update public.services
set image='https://images.unsplash.com/photo-1786489785813-8057d678d91e?auto=format&fit=crop&w=1200&q=78'
where sort_order=7 and image like '%photo-1492144534655-ae79c964c9d7%';

update public.services
set image='https://images.unsplash.com/photo-1764122623556-90a7d480df53?auto=format&fit=crop&w=1200&q=78'
where sort_order=8 and (image like '%photo-1489824904134-891ab64532f1%' or image like '%photo-1487754180451-c456f719a1fc%');
