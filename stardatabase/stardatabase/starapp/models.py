# This is an auto-generated Django model module.
# You'll have to do the following manually to clean this up:
#   * Rearrange models' order
#   * Make sure each model has one field with primary_key=True
#   * Make sure each ForeignKey and OneToOneField has `on_delete` set to the desired behavior
#   * Remove `managed = False` lines if you wish to allow Django to create, modify, and delete the table
# Feel free to rename the models, but don't rename db_table values or field names.
from django.db import models


class Stars(models.Model):
    rank = models.SmallIntegerField(db_column='RANK', primary_key=True)  # Field name made lowercase.
    proper_name = models.CharField(db_column='PROPER_NAME', max_length=50, db_collation='SQL_Latin1_General_CP1_CI_AS', blank=True, null=True)  # Field name made lowercase.
    greek_letter_name = models.CharField(db_column='GREEK_LETTER_NAME', max_length=50, db_collation='SQL_Latin1_General_CP1_CI_AS', blank=True, null=True)  # Field name made lowercase.
    class_field = models.CharField(db_column='CLASS', max_length=50, db_collation='SQL_Latin1_General_CP1_CI_AS', blank=True, null=True)  # Field name made lowercase. Field renamed because it was a Python reserved word.
    dist_ly = models.FloatField(db_column='DIST_LY', blank=True, null=True)  # Field name made lowercase.
    app_mag = models.FloatField(db_column='APP_MAG', blank=True, null=True)  # Field name made lowercase.
    abs_mag = models.FloatField(db_column='ABS_MAG', blank=True, null=True)  # Field name made lowercase.
    rad_vel_km_s = models.FloatField(db_column='RAD_VEL_km_s', blank=True, null=True)  # Field name made lowercase.
    vel_km_s = models.FloatField(db_column='VEL_km_s', blank=True, null=True)  # Field name made lowercase.
    remarks = models.CharField(db_column='REMARKS', max_length=150, db_collation='SQL_Latin1_General_CP1_CI_AS', blank=True, null=True)  # Field name made lowercase.

    class Meta:
        managed = False
        db_table = 'Stars'
